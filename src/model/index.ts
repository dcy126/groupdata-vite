
//const url='http://46.29.166.64:8080';
//const url='http://127.0.0.1:8080';
import axios  from 'axios';

let url=import.meta.env.VITE_API_BASE_URL;
//const url='http://dcy126.tpddns.cn:18080';


type APIParams = {
    results?: number;
    page?: number;
    sortField?: string;
    sortOrder?: number;
    recent?: boolean;
    [key: string]: any;
};

const getJava=(header: string,method: string,params: APIParams={})=>{
    return axios.get(url+header+method, {params: params});
};


export{
    url,
    getJava
};

export type{
    APIParams
};