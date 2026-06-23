import { useState } from "react";

//URL DE LA API
const API_URL = "http://localhost:4000/api/providers";

const useProvideers =() =>{
    const [provideers, setProvideers] = useState([]);
    const [loading, setLoading] = useState(false);

    //Obtener proveedores
    const getProviders = async () =>{
        try{
            setLoading(true);

            const response = await fetch(API_URL);
            const data = await response.json();

            setProvideers(data);
        }catch (error){
          console.error(error);
        }finally{
            setLoading(false)
        }
    };

    
    //crear un proveedor
    const createProvider = async (formData) =>{
        try {
            const response = await fetch(API_URL , {
                method: "POST",
                body: formData,
            })

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message);
            }

            await getProviders();

            return{
                success: true,
                message: data.message,
            }
        } catch (error) {
            return{
                success: false,
                message: data.message,
            }
        }
    }


    return{
        provideers,
        loading,
        getProviders,
        createProvider,
        setProvideers,
    };
};

export default useProvideers;