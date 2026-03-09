import { Webhook } from "svix";
import User from "../models/User.js";

// API Controller Function to Manage Clerk User with database
export const clerkWebhooks = async (req, res) => {
    try {

        console.log("Webhook received");

        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET)
        // Verify Header

        await whook.verify(JSON.stringify(req.body),{
            "svix-id" : req.headers["svix-id"],
            "svix-timestamp" : req.headers["svix-timestamp"],
            "svix-signature" : req.headers["svix-signature"]
        })

        // Getting data from request body
        const { data, type } = req.body

        console.log("Event Type:", type)

        switch (type) {

            case 'user.created': {

                    const email = data.email_addresses?.[0]?.email_address;

                    if (!email) {
                        console.log("Email missing in webhook:", data);
                        return res.json({ message: "Email missing" });
                    }

                    const userData = {
                        _id: data.id,
                        email: email,
                        name: data.first_name + " " + data.last_name,
                        image: data.image_url,
                        resume: ''
                    }

                    await User.create(userData)

                    res.json({})
                    break;
            }

            case 'user.updated': {

                    const email = data.email_addresses?.[0]?.email_address;

                    const userData = {
                        email: email,
                        name: data.first_name + " " + data.last_name,
                        image: data.image_url,
                    }

                    await User.findByIdAndUpdate(data.id, userData)

                    res.json({})
                    break;
            }

            case 'user.deleted': {

                await User.findByIdAndDelete(data.id)
                res.json({})
                break;
            }

            default:
                return res.json({ message: "Event ignored" })
        }

    } catch (error) {

        console.log(error)

        res.json({ success: false, message: error.message })
    }
}