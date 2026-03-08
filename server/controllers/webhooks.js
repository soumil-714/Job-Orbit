import { Webhook } from "svix";
import User from "../models/User.js";
import connectDB from "../config/db.js";

// API Controller Function to Manage Clerk User with database
export const clerkWebhooks = async (req, res) => {
    try {

        await connectDB();
        console.log("Webhook received");
        console.log("Event Type:", type);
        console.log("User Data:", data);

        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)

        const headers = {
            "svix-id": req.headers["svix-id"] || req.headers["Svix-Id"],
            "svix-timestamp": req.headers["svix-timestamp"] || req.headers["Svix-Timestamp"],
            "svix-signature": req.headers["svix-signature"] || req.headers["Svix-Signature"]
        };

        const evt = whook.verify(req.body.toString(), headers);

        const { data, type } = evt

        console.log("Event Type:", type)

        switch (type) {

            case 'user.created': {

                console.log("Creating user...");

                const email = data.email_addresses?.find(
                    email => email.id === data.primary_email_address_id
                )?.email_address || "noemail@example.com";

                const userData = {
                    _id: data.id,
                    email: email,
                    name: `${data.first_name || ""} ${data.last_name || ""}`,
                    image: data.image_url,
                    resume: ''
                };

                console.log("User Data:", userData);

                const newUser = await User.create(userData);

                console.log("User inserted:", newUser);

                return res.json({ success: true })
            }

            case 'user.updated': {

                const userData = {
                    email: data.email_addresses[0].email_address,
                    name: data.first_name + " " + data.last_name,
                    image: data.image_url,
                }

                await User.findByIdAndUpdate(data.id, userData)

                return res.json({ success: true })
            }

            case 'user.deleted': {

                await User.findByIdAndDelete(data.id)

                return res.json({ success: true })
            }

            default:
                return res.json({ message: "Event ignored" })
        }

    } catch (error) {

        console.log(error)

        res.json({ success: false, message: error.message })
    }
}