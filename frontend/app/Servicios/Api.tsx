import axios from "axios"


const API_URL='http://localhost:5000'

export const fetchPromedioCategoriaProducto = async () => {
    const response = await axios.get(`${API_URL}/promedio-valor-category`)
    return response.data.data
}

export const fetchCantidadMarcaProducto = async () => {
    const response = await axios.get(`${API_URL}/cantidad-productos-marca`)
    return response.data.data
}

