import {
    collection,
    getDocs
} from "firebase/firestore";

import { db } from "./firebase";

async function test(){

    const querySnapshot = await getDocs(
        collection(db,"products")
    );

    console.log(querySnapshot.docs);

}

test();