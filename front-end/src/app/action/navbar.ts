// app/actions/navbar.ts
'use server'

import { STRAPI_URL } from "../api"
import { revalidatePath } from "next/cache"

export async function updateNavbar(formData: FormData) {
  const list = formData.get('list') as string
  const logo = formData.get('logo') as File | null
  const documentId = formData.get('id') as string
  console.log('document id fff',documentId)
  console.log("TEXT:", list)
  
  let logoId = null;

  try {
      if (logo && logo.size > 0) {
        console.log("FILE uploading:", {
            name: logo.name,
            size: logo.size,
            type: logo.type
        })
        
        const uploadData = new FormData();
        // Strapi expects 'files' for the file upload endpoint
        uploadData.append('files', logo);

        const uploadRes = await fetch(`${STRAPI_URL}/api/upload`, {
            method: 'POST',
            body: uploadData,
        });

        if (!uploadRes.ok) {
            const error = await uploadRes.json();
            throw new Error(`Upload failed: ${JSON.stringify(error)}`);
        }

        const uploadedFiles = await uploadRes.json();
        // Strapi returns an array of uploaded files
        if (uploadedFiles && uploadedFiles.length > 0) {
            logoId = uploadedFiles[0].id;
        }
      }

      // Construct payload according to schema
      const payload: any = {
          data: {
              list: list,
          }
      };

      if (logoId) {
          payload.data.logo = logoId;
      }

      console.log("PAYLOAD:", JSON.stringify(payload, null, 2));

      // Determine endpoint
      const endpoint = `${STRAPI_URL}/api/nav`; 
      console.log("ENDPOINT:", endpoint);
      
      const updateRes = await fetch(endpoint, {
          method: 'PUT',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
      });

      if (!updateRes.ok) {
          const errorText = await updateRes.text();
          let errorJson;
          try {
             errorJson = JSON.parse(errorText);
          } catch (e) {
             errorJson = errorText;
          }
          console.error("Strapi Update Error:", errorJson);
          throw new Error(`Update failed: ${JSON.stringify(errorJson)}`);
      }
      
      const result = await updateRes.json();
      console.log("Update success:", result);
      
      revalidatePath('/')
      
  } catch (error) {
      console.error("Error updating navbar:", error);
      // You might want to return an error state here to the UI
  }
}
