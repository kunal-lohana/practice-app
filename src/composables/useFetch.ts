export const useFetch = async(url: string) => {
    try {
        const response = await fetch(url, {});
        if(!response.ok) {
            const error = response.status === 500 ? 'Error: Bad Request' : 'Error: Network issue';
            throw new Error(error);
        }
         const data= await response.json();
         return data.data;
    } catch(error) {
        console.log(error);
        throw error;
    }

}