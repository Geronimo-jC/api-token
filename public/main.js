const getNames = async ()=>{
    const response = await fetch("/api",{
        method:"GE  T",
        headers:{
            "x-api-key":"HOLA MUNDO"
        }
    });
    const data = await response.json()
    console.log(data)
}

const objeto = {
    clave:"Dato"
}

getNames();