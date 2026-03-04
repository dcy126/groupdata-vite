import {getJava} from './index';
import type {APIParams} from './index';
import {store} from '../store/store'
const path='/player/';
 
const getRoleData=(params: APIParams={})=>{
    params.player=store.state.c_player;
    return getJava(path,'getRoleData',params);
    //return axios.get(url+base+'getRoleData', { params });
};

const getPlayerData=(params: APIParams={})=>{
    params.role=store.state.c_role;
    return getJava(path,'getPlayerData',params);
    //return axios.get(url+base+'getPlayerData', { params });
};

const getRoleZhu=(role: string ,)=>{
    let params:APIParams={};
    params.role=role;
    return getJava(path,'getRoleZhu',params);
    //return axios.get(url+base+'getRoleData', { params });
};

const getRoleCompare=(role_1: string ,role_2: string )=>{
    let params:APIParams={};
    params.role_1=role_1;
    params.role_2=role_2;
    return getJava(path,'getRoleCompare',params);
    //return axios.get(url+base+'getPlayerData', { params });
};

const getPlayerCompare=(player_1: string ,player_2: string )=>{
    let params:APIParams={};
    params.player_1=player_1;
    params.player_2=player_2;
    return getJava(path,'getPlayerCompare',params);
    //return axios.get(url+base+'getPlayerData', { params });
};

export{
    getRoleData,
    getPlayerData,
    getRoleZhu,
    getRoleCompare,
    getPlayerCompare
};