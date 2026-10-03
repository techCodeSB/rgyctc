"use server";

import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";
import { headers } from "next/headers";

export async function editCenterFormAction(prev, formData) {
    try {
        // Middleware se verified center ID
        const headersList = await headers();
        const centerId = headersList.get("x-center-id");

        if (!centerId) {
            return {
                status: false,
                msg: "Unauthorized"
            };
        }

        // Form data
        const centerName = formData.get("centerName")?.toString().trim();
        const directorName = formData.get("directorName")?.toString().trim();
        const email = formData.get("email")?.toString().trim();
        const phone = formData.get("phone")?.toString().trim();
        const city = formData.get("city")?.toString().trim();
        const pinCode = formData.get("pinCode")?.toString().trim();
        const state = formData.get("state")?.toString().trim();
        const address = formData.get("address")?.toString().trim();

        // Validation
        if (!centerName) {
            return {
                status: false,
                msg: "Center Name is required"
            };
        }

        if (!directorName) {
            return {
                status: false,
                msg: "Director Name is required"
            };
        }

        if (!email) {
            return {
                status: false,
                msg: "Email is required"
            };
        }

        if (!phone) {
            return {
                status: false,
                msg: "Phone is required"
            };
        }

        if (!city) {
            return {
                status: false,
                msg: "City is required"
            };
        }

        if (!pinCode) {
            return {
                status: false,
                msg: "Pin Code is required"
            };
        }

        if (!state) {
            return {
                status: false,
                msg: "State is required"
            };
        }

        if (!address) {
            return {
                status: false,
                msg: "Address is required"
            };
        }

        await dbConnect();

        const center = await centerModel.findById(centerId);

        if (!center) {
            return {
                status: false,
                msg: "Center not found"
            };
        }

        const updatedCenter = await centerModel.findByIdAndUpdate(
            centerId,
            {
                centerName,
                directorName,
                email,
                phone,
                city,
                pinCode,
                state,
                address
            },
            {
                new: true,
                runValidators: true
            }
        ).lean();

        return {
            status: true,
            msg: "Center profile updated successfully",
            data: JSON.parse(JSON.stringify(updatedCenter))
        };

    } catch (error) {
        console.error("Edit Center Error:", error);

        return {
            status: false,
            msg: "Something went wrong!"
        };
    }
}