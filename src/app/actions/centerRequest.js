'use server'

import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import dbConnect from '@/lib/connection';
import centerRequestModel from '@/models/centerRequest';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

const saveFile = async (file) => {
    if (!file || file.size === 0) return null;

    await mkdir(UPLOAD_DIR, { recursive: true });

    const ext = path.extname(file.name) || '';
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
    const filePath = path.join(UPLOAD_DIR, filename);

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(filePath, buffer);

    return `/uploads/${filename}`; // path saved in DB, servable directly
};

export async function submitCenterRequest(prevState, formData) {
    const fields = {
        name: formData.get('center_name')?.trim(),
        centerHead: formData.get('center_head')?.trim(),
        email: formData.get('email')?.trim(),
        phone: formData.get('phone')?.trim(),
        homeAdd: formData.get('home_address')?.trim(),
        homeCity: formData.get('home_city')?.trim(),
        homeZipCode: formData.get('home_zip_code')?.trim(),
        homeState: formData.get('home_state')?.trim(),
        instituteAdd: formData.get('institute_address')?.trim(),
        instituteCity: formData.get('institute_city')?.trim(),
        instituteZipCode: formData.get('institute_zip_code')?.trim(),
        instituteState: formData.get('institute_state')?.trim(),
        terms: formData.get('terms') === 'on',
    };

    for (const [key, value] of Object.entries(fields)) {
        if (key === 'terms') continue;
        if (!value) return { success: false, error: `Missing field: ${key}` };
    }
    // if (!fields.terms) return { success: false, error: 'You must accept the terms' };
    // if (!/^\S+@\S+\.\S+$/.test(fields.email)) return { success: false, error: 'Invalid email' };
    // if (!/^\d{10}$/.test(fields.phone)) return { success: false, error: 'Phone must be 10 digits' };
    // if (!/^\d{6}$/.test(fields.homeZipCode)) return { success: false, error: 'Invalid home zip code' };
    // if (!/^\d{6}$/.test(fields.instituteZipCode)) return { success: false, error: 'Invalid institute zip code' };

    const headPhoto = formData.get('head_photo');
    const voterCard = formData.get('voter_card');
    const panCard = formData.get('pan_card');
    const bankDeposit = formData.get('bank_deposit');

    if (![headPhoto, voterCard, panCard, bankDeposit].every(f => f && f.size > 0)) {
        return { success: false, error: 'All documents are required' };
    }

    try {
        const [instituteHedPhoto, voterImg, panImg, bankDepositImg] = await Promise.all([
            saveFile(headPhoto),
            saveFile(voterCard),
            saveFile(panCard),
            saveFile(bankDeposit),
        ]);

        await dbConnect();
        await centerRequestModel.create({ ...fields, instituteHedPhoto, voterImg, panImg, bankDepositImg });
        return { success: true, error: null };
    } catch (err) {
        return { success: false, error: 'Failed to save request. Try again.' };
    }
}