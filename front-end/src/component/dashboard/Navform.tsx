'use client'

import { updateNavbar } from "@/app/action/navbar"
import { STRAPI_URL } from "@/app/api"
import { NavigationItem } from "@/type/nav"
import { useState } from "react"

export default function NavbarForm({ data }: { data: NavigationItem }) {
  const [preview, setPreview] = useState<string | null>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    setPreview(url)
  }
 console.log("form data",data);
  return (
    <form action={updateNavbar}>
        <input type="hidden" name="id" value={data?.documentId} />
      <div className="flex flex-col space-y-2">
        <label>Choose your Logo</label>
        <input
          name="logo"
          type="file"
          onChange={handleFileChange}
          className="border-2 px-5 py-2"
        />

        {(preview || data?.logo?.url) && (
          <img
            src={preview || `${STRAPI_URL}${data?.logo?.url}`}
            alt="Preview"
            className="w-32 h-32 object-cover rounded"
          />
        )}
      </div>

      <div className="flex flex-col my-6 space-y-2">
        <label>Item list</label>
        <input
          name="list"
          type="text"
          defaultValue={data?.list}
          className="border-2 px-5 py-2"
        />
      </div>

      <button className="bg-green-500 px-7 py-3 rounded text-white">
        Submit
      </button>
    </form>
  )
}
