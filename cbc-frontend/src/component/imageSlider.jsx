import { useState } from "react"

export default function ImageSlider(props){
    const [activeImage,setActiveImageIndex]=useState(0);
    const images=props.images;
    return(
        <div className="w-[400px] h-[500px]">
            <img src={images[activeImage]} className="w-full h-[400px] object-cover"/>
            <div className="w-full h-[100px] flex flex-row justify-center items-center">
                {
                    images.map(
                        (image,index)=>{
                            return(
                                <img src={image} key={index} className="w-[90px] h-[90px] object-cover gap-[2px]"/>
                            )
                        }
                    )
                }

            </div>
        </div>
    )
}