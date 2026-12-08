'use client'
import { useEffect, useState } from "react"
import useSWR from 'swr';
import {Product} from '@/models/interfaces'

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function produtos() {

// A. Fetch de dados
const {data, error, isLoading} = useSWR<Product[]>('https://deisishop.pw.deisi.ulusofona.pt/products', fetcher);

// Renderização

if(error) return ( <p> erro ao carregar </p>) 
if(isLoading) return <p> A carregar </p>
if(!data) return <p> empty </p>

JSON.stringify(data);

return(

    <section>
    {data.map((produto) =>
        (
       // 3. Key obrigatória e tag fechada corretamente
        <article key={produto.id}>
          <h2>{produto.title}</h2>
          <p>{produto.price} €</p>
         <img src={produto.image} alt={produto.title} />
        </article>
      ))
    }
    </section>

);
}
