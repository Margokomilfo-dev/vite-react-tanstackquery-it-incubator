import './App.css'
import {client} from "./shared/api/client.ts";
import {useQuery} from "@tanstack/react-query";
import {useEffect, useState} from "react";

function App() {
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        const id = setInterval(() => setIsVisible(v => !v), 5000);
        return () => clearInterval(id);
    }, [])
    // useEffect(() => {
    //     //так как нельзя использовать эвейт в юзэффекте кладем в асинк функцию и вызываем
    //     (async function () {
    //         const result = await client.GET('/playlists')
    //         const data = result.data
    //         console.log(data)
    //         // const result = await fetch('https://musicfun.it-incubator.app/api/1.0/playlist',{
    //         //     headers: {'api-key': 'bec3c8ba-9e82-4cd0-bd24-7eb6ee83a3db'}
    //         // })
    //         // const data = result.json()
    //         // console.log(data)
    //     })()
    // }, []);

  return (
    <>
        {isVisible && <Playlists/>}
      hello world!!!
    </>
  )
}

export default App


const Playlists = () => {
    const query = useQuery({
        // staleTime: 10000,
        gcTime: 4000,
        queryKey: ['playlists'],
        queryFn: () => client.GET('/playlists')}
    )
    return (
        <>
            {query.data?.data?.data.map((playlist) => (
                <div>{playlist.attributes.title}</div>
            ))}
        </>
    )}