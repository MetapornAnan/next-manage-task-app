"use client"

import logoimg from "@/assets/task.png";
import FooterSAU from "@/components/FooterSAU";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";


export default function Page() {

    //สร้าง state เพื่อจัดการกับข้อมูลใน component
    const [title,setTitle] = useState<string>('');
    const [detail,setDetail] = useState<string>('');
    const [imageFile,setImageFile] = useState<File | null>(null); //เก็บตัวรูปที่เลือก
    const [imagePreview,setImagePreview] = useState<string | null>(null);
    const [isCompleted,setIsCompleted] = useState<boolean>(false);

    // ฟังก์ชันเลือกรูป และแสดงรูป
    const handleSelectImage = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const file = e.target.files?.[0];

        if(file){
            setImageFile(file); //เอารูปกำหนดให้กับ imageFile
            setImagePreview(URL.createObjectURL(file)); //เอาตำแหน่งรูปกำหนดให้กับ imagePreview
        }
    }

    return (
        <>
            <div className="w-3/5 mt-10 p-10 shadow-xl mx-auto border border-gray-400 rounded-xl flex flex-col justify-center items-center">
                <Image src={logoimg} alt="logo" width={100} height={100} />

                <h1 className="mt-5 text-2xl font-bold text-gray-700">
                    แก้ไขงาน
                </h1>
                <h1 className="mt-3 text-lg text-gray-700">
                    แก้ไขงาน
                </h1>
                {/* ส่วนของการป้อนงาน และรายละเอียดงาน */}
                <div className="w-full flex flex-col mt-8">
                    <h1>ชื่องาน</h1>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                            className="p-2 border-gray-700 rounded mt-1 mb-2" />
                    <h1>รายละเอียดงาน</h1>
                    <textarea
                        value={detail} onChange={(e) => setDetail(e.target.value)}
                        className="p-2 border border-gray-700 rounded mt-1 mb-2"
                        rows={4}
                    ></textarea>
                </div>

                {/* ส่วนเลือกรูป */}
                <div className="w-full flex flex-col mt-5">
                    <h1>อัปโหลดรูป</h1>
                    <input id="selectImage" type="file" accept="image/*"
                            className="hidden" onChange={handleSelectImage}/>
                    <label htmlFor="selectImage"
                            className="px-4 py-2 bg-blue-600 text-white
                                        rounded mt-1 mb-2 w-30 text-center">
                        เลือกรูป
                    </label>
                    {/* แสดงรูป */}
                    {
                        //ตรวจสอบว่ามีการเลือกรูปหรือไม่
                        imagePreview &&
                        <Image src={imagePreview} alt="preview" width={150} height={150}/>
                    }
                </div>

                {/* ส่วนเลือกสถานะงาน */}
                <div className="w-full flex flex-col mt-5">
                    <h1>สถานะงาน</h1>
                    <select className="p-2 border border-gray-700 rounded mt-1 mb-2">
                        <option value="1">เสร็จแล้ว</option>
                        <option value="0">ยังไม่เสร็จ</option>
                    </select>
                </div>

                {/* ส่วนของการบันทึกงานใหม่ */}
                <button className="w-full px-4 py-2 bg-green-600 text-white 
                                hover:bg-green-500 rounded mt-5">
                    บันทึกงานใหม่
                </button>

                {/* ส่วนปุ่มกลับไปที่หน้า /showalltask */}
                <Link href={'/showalltask'} className="mt-3 text-blue-500">
                    กลับไปที่หน้าแสดงงานทั้งหมด
                </Link>
            </div>
            
            {/* ส่วนของ Footer */}
            <FooterSAU />
            
        </>
    );
}