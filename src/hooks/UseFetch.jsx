import { useEffect, useState } from 'react'

export function UseFetch(url) {
	// STATE
	const [dataBase, setData]=useState(null)
	const [isPending, setPending]=useState(false)
	const [error, setError]=useState(null)

	// funnksiya
	useEffect(()=>{
		const useFetch=async ()=>{
			setPending(true)
			try{
				const response =await fetch(url)
				if(!response.ok){
					throw new Error(response.statusText)
				}
				const data=await response.json()
				setData(data)
				setPending(false)				
			}
			catch(err){
				setError(err.message)
				setPending(false)
			}
		}
		useFetch()
	},[url])

	return {dataBase, isPending, error} 
}