import { ref } from "vue";
import { auth } from "@/firebase/config";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

let error = ref("");
let createAccount = async (email, password, displayName) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    if (!res) {
      throw new Error("Count not create new user");
    }
    await updateProfile(res.user, { displayName });
    return res;
  } catch (err) {
    error.value = err.message
      .replace("Firebase: ", "")
      .replace(/\s*\(auth\/.*\)\.?/, "");
  }
};

let useSignup = () => {
  return { error, createAccount };
};

export default useSignup;
