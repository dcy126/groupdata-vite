
import {getJava} from './index';
import type {APIParams} from './index';
import {store} from '../store/store'
const path='/base/';

const getBaseData=(params: APIParams={})=>{
    return getJava(path,'getBaseData',params);
    //return axios.get(url+base+'getBaseData', { params });
};

const getPlayerData=(params: APIParams={})=>{
    params.recent=store.state.recent;
    return getJava(path,'getPlayerData',params);
    //return axios.get(url+base+'getPlayerData', { params });
};

const getRoleData=(params: APIParams={})=>{
    params.recent=store.state.recent;
    return getJava(path,'getRoleData',params);
    //return axios.get(url+base+'getRoleData', { params });
};

const getOverData=(params: APIParams={})=>{
    return getJava(path,'getOverFData',params);
    //return axios.get(url+base+'getOverData', { params });
};

const getPlayerList=(params: APIParams={})=>{
    return getJava(path,'getPlayerList',params);
    //return axios.get(url+base+'getPlayerData', { params });
};

const getRoleList=(params: APIParams={})=>{
    return getJava(path,'getRoleList',params);
    //return axios.get(url+base+'getRoleData', { params });
};


export {
    getBaseData,
    getPlayerData,
    getRoleData,
    getOverData,
    getPlayerList,
    getRoleList
};