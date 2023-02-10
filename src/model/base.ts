import axios  from 'axios';
import {store} from '../store/store'
const url='http://46.29.166.64:8080';
//const url='http://127.0.0.1:8080';
const base='/base/'

type APIParams = {
    results: number;
    page?: number;
    sortField?: string;
    sortOrder?: number;
    recent?: boolean;
    [key: string]: any;
};

const getBaseData=(params: APIParams)=>{
    return axios.get(url+base+'getBaseData', { params });
}

const getPlayerData=(params: APIParams)=>{
    params.recent=store.state.recent;
    return axios.get(url+base+'getPlayerData', { params });
}

const getRoleData=(params: APIParams)=>{
    params.recent=store.state.recent;
    return axios.get(url+base+'getRoleData', { params });
}

const getOverData=(params: APIParams)=>{
    return axios.get(url+base+'getOverData', { params });
}

export {
    getBaseData,
    getPlayerData,
    getRoleData,
    getOverData
}