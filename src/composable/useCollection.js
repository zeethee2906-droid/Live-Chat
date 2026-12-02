import { db } from "@/firebase/config";
import { addDoc, collection } from "firebase/firestore";
import { ref } from "vue";

let useCollection = (col) => {
  let error = ref(null);
  let addNewDoc = async (doc) => {
    try {
       let res = await addDoc(collection(db,col),doc)
       return res
    } catch (err) {
        console.log(err.message)
       error.value ="Internal server error"
    }
  }
  return { error, addNewDoc };
};

export default useCollection;
