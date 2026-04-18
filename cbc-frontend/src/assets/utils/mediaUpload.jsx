import { createClient } from "@supabase/supabase-js";


const url="https://cynwumrxijkxryvcpsxp.supabase.co";
const key="sb_publishable_qJERd4pfwyE8lAjtugiscg_Osod_uk4";
const supabase = createClient(url, key);

export default function UploadFile(file){
    const promise = new Promise((resolve, reject)=>{
        if(file==null){
            reject("No file provided");
            return;
        }
        const timestamp=new Date().getTime();
        const fileName=timestamp+"-"+file.name;

        supabase.storage.from("images").upload(fileName, file, {
            cacheControl: "3600",
            upsert: false
        }).then(({ data, error }) => {
            if (error) {
                console.error("Error uploading file:", error);
                reject(error);
                return;
            }
            const { data: urlData } = supabase.storage.from("images").getPublicUrl(fileName);
            const publicUrl = urlData.publicUrl;
            console.log("File uploaded successfully. Public URL:", publicUrl);
            resolve(publicUrl);
        }).catch((error)=>{
            console.error("Error uploading file:", error);
            reject(error);
        });
    });
    return promise;
}