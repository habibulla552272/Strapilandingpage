export const STRAPI_URL = "http://localhost:1337";

export async function getNav() {
  try {
    const res = await fetch(`${STRAPI_URL}/api/nav?populate=*`);
    const data = await res.json();
    // console.log('data' ,data)
    return await data?.data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
  }
}
export async function getHero() {
  const res = await fetch(`${STRAPI_URL}/api/heroes?populate=*`);
  const data = await res.json();
  // console.log('data' ,data)
  return data?.data;
}

export async function getfeatures() {
  try {
    const res = await fetch(`${STRAPI_URL}/api/features?populate=*`);
    const data = await res.json();
    return await data?.data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
  }
}


export async function getFooter() {
     try{
          const res=await fetch(`${STRAPI_URL}/api/footers?populate=*`);
          const data= await res.json();
          return await data?.data;
     }catch(error){
          if(error instanceof Error){
               throw new Error(error.message);
          }
     }
     
}1