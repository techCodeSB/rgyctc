"use server";

import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";
import { headers } from "next/headers";

export async function changeCenterPassword(prev, formData) {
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
        const currentPassword = formData.get("currentPassword")?.toString().trim();
        const newPassword = formData.get("newPassword")?.toString().trim();
        const confirmPassword = formData.get("confirmPassword")?.toString().trim();

        // Validation
        if (!currentPassword) {
            return {
                status: false,
                msg: "Enter your current password"
            };
        }

        if (!newPassword) {
            return {
                status: false,
                msg: "Enter your new password"
            };
        }

        if (!confirmPassword) {
            return {
                status: false,
                msg: "Please confirm your new password"
            };
        }

        if (confirmPassword !== newPassword) {
            return {
                status: false,
                msg: "New Password and Confirm Password dose't match"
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

        // Check current password
        if (center.password !== currentPassword) {
            return {
                status: false,
                msg: "Current Password dose't match"
            };
        }

        const updatedCenter = await centerModel.findByIdAndUpdate(centerId, { password: newPassword },
            { new: true, runValidators: true }).lean();

        return {
            status: true,
            msg: "Password change successfully",
            data: JSON.parse(JSON.stringify(updatedCenter))
        };

    } catch (error) {
        return {
            status: false,
            msg: "Something went wrong!"
        };
    }
}