
//const url='http://46.29.166.64:8080';
//const url='http://127.0.0.1:8080';
import axios  from 'axios';
let url:string;
import config from '@/assets/info.json'
if (process.env.NODE_ENV === "development") {
    url='http://127.0.0.1:8080';
    console.info("现在是开发环境！");
    url='http://192.168.0.104:8081';
}
else {
        url=config.url;
}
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