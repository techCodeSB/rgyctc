"use server";

import fs from "fs";
import path from "path";
import { headers } from "next/headers";
import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";
import paymentModel from "@/models/payments";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_TRANSFER_TYPES = ["NEFT", "Cash Deposit", "Cheque", "UPI"];
const MAX_SIZE = 500 * 1024;

export async function addPaymentRequestAction(prev, formData) {
    let filePath = null;

    try {
        // Middleware se verified center ID
        const headersList = await headers();
        const centerId = headersList.get("x-center-id");

        if (!centerId) {
            return { status: false, msg: "Unauthorized" };
        }

        // Form data
        const get = (key) => formData.get(key)?.toString().trim();

        const bankName = get("bankName");
        const transferType = get("transferType");
        const amount = Number(get("amount"));
        const depositDate = get("depositDate");
        const receiptImg = formData.get("receiptImg");

        // Validation
        const required = {
            "Bank Name": bankName,
            "Transfer Type": transferType,
            "Amount": amount,
            "Deposit Date": depositDate,
        };

        for (const [label, value] of Object.entries(required)) {
            if (!value) return { status: false, msg: `${label} is required` };
        }

        if (!ALLOWED_TRANSFER_TYPES.includes(transferType)) {
            return { status: false, msg: "Invalid transfer type" };
        }
        if (!Number.isFinite(amount) || amount <= 0) {
            return { status: false, msg: "Amount must be greater than 0" };
        }

        const parsedDate = new Date(depositDate);
        if (isNaN(parsedDate.getTime())) {
            return { status: false, msg: "Invalid deposit date" };
        }
        if (parsedDate > new Date()) {
            return { status: false, msg: "Deposit date cannot be in the future" };
        }

        if (!receiptImg || typeof receiptImg === "string" || receiptImg.size === 0) {
            return { status: false, msg: "Receipt Image is required" };
        }
        if (!ALLOWED_TYPES.includes(receiptImg.type)) {
            return { status: false, msg: "Only JPG, PNG or WEBP image allowed" };
        }
        if (receiptImg.size > MAX_SIZE) {
            return { status: false, msg: "Receipt image must be 500 KB or smaller." };
        }

        await dbConnect();

        // Center check
        const centerData = await centerModel.findById(centerId);
        if (!centerData) {
            return { status: false, msg: "Center not found" };
        }

        // Save image to public/payment_receipt
        const uploadDir = path.join(process.cwd(), "public", "payment_receipt");
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const ext = receiptImg.type.split("/")[1];
        const buffer = Buffer.from(await receiptImg.arrayBuffer());
        const fileName = `${centerId}_${Date.now()}.${ext}`;
        filePath = path.join(uploadDir, fileName);

        fs.writeFileSync(filePath, buffer);
        const dbImagePath = `/payment_receipt/${fileName}`;

        // Create payment request
        let insert;
        try {
            insert = await paymentModel.create({
                centerId,
                bankName,
                transferType,
                amount,
                depositDate: parsedDate,
                receiptImg: dbImagePath,
                // requestStatus defaults to "pending"
            });
        } catch (dbErr) {
            console.error("Payment create error:", dbErr);
            fs.unlink(filePath, () => {}); // rollback image on db failure
            return { status: false, msg: "Data not created!" };
        }

        return {
            status: true,
            msg: "Payment request submitted successfully",
            data: JSON.parse(JSON.stringify(insert)),
        };
    } catch (error) {
        console.error("Add Payment Request Error:", error);
        if (filePath) fs.unlink(filePath, () => {});
        return { status: false, msg: "Something went wrong!" };
    }
}
