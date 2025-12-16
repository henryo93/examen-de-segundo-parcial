'use client'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { fetchCantidadMarcaProducto } from '@/app/Servicios/Api';
import React, { useEffect, useState } from 'react'
import { Pie } from 'react-chartjs-2';
ChartJS.register(ArcElement, Tooltip, Legend);

export default function page() {

     const [chardData, setCharData]= useState({
        labels:[] as string[],
        datasets:[{
            labels:'',
            data:[] as any,
            backgroundColor:[] as any
        }]
      });

      useEffect(()=>{
            fetchCantidadMarcaProducto()
            .then((data)=>{
                
                const labelsMarca= data.map((item:any)=> item.brandCode)
                const dataCantidad= data.map((item:any)=>item.cantidad);
                setCharData({
                    labels:labelsMarca,
                    datasets:[{
                        labels:labelsMarca,
                        data:dataCantidad,
                        backgroundColor:[ 'rgba(255, 99, 132, 0.2)',
                                    'rgba(54, 162, 235, 0.2)']  
                    }]
                })
            })
            .catch((error)=> alert(error))
      },[])
  return (
    
    <Pie data={chardData}></Pie>
  )
}
