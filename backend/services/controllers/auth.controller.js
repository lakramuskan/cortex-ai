import { getAuth} from "firebase-admin/auth";
export const login = async (req, res) =>{
    try{
            const {token} = req.body;
            const decoded = getAuth(app).verifyIdToken(token)
            const user=await User.findone({
                firebaseUid:decoded.firebaseUid
            })

            if(!user){
                user=await User.create({
                    firebaseUid:decoded.uid,
                    email:decoded.email,
                    name:decoded.name,
                    avatar:decoded.picture
                });
            }

            const sessionId=crypto.randomUUID()

            res.cookie("session",sessionId,{
                httpOnly:true,
                secure:false, // Set to true in production
                sameSite:"strict",// Set to "strict" or "lax" based on your requirements
                maxAge:24*60*60*1000
            })

            return res.status(200).json(user)
        }
        catch(error){
            console.error("Login failed:", error);
            res.status(500).json({ message: "Internal server error"$ });
        }

    }

    