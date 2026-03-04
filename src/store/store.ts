import { createStore } from 'vuex'
import createPersistedstate  from 'vuex-persistedstate'

interface TagState{
  label: string;
  active: boolean;
};
// 创建一个新的 store 实例
const store = createStore({
  state () {

    let searchPalyerTags:Array<TagState>=[];
    let searchRoleTags:Array<TagState>=[];
    return {
        recent: false,
        changeCurrentRole:false,
        changeCurrentPlayer:false,
        c_player:"w绚濑绘里w",
        c_role:"赵襄",
        searchPalyerTags:searchPalyerTags,
        searchRoleTags:searchRoleTags,
    }
  },
  mutations: {
    closeModel(state,model:'changeCurrentRole'|'changeCurrentPlayer'){
      state[model]=false;
    },
    changeCurrent(state,{c,str}:{c:'c_player'|'c_role',str:string}){
      state[c]=str;
    },
    setRecent(state,a:boolean) {
      state.recent=a;
    },
    addTag(state,{type,label}:{type:'searchPalyerTags'|'searchRoleTags',label: string}){
      const b=state[type].some((val:TagState, index:number, array:Array<TagState>)=>{
        if(val.label===label)
        {
          array[index].active=true;
          return true;
        }
        return false;
      });
      if(!b) state[type].push({label:label,active:true});
    },
    deleteTag(state,{type,label}:{type:'searchPalyerTags'|'searchRoleTags',label: string|number}){
      if(typeof label==='string')
      {
        state[type].some((val:TagState, index:number, array:Array<TagState>)=>{
          if(val.label===label)
          {
            array.splice(index);
            return true;
          }
          return false;
        });
      }
      else
      {
        state[type].splice(label);
      }
    },
    changeTag(state,{type,label,active}:{type:'searchPalyerTags'|'searchRoleTags',label: string|number,active:boolean}){
      if(typeof label==='string')
      {
        state[type].some((val:TagState, index:number, array:Array<TagState>)=>{
          if(val.label===label)
          {
            array[index].active=active;
            return true;
          }
          return false;
        });
      }
      else
      {
        state[type][label].active=active;
      }
    }

  },
  plugins:[
    /*key ：存储持久状态的键。（默认：vuex）
    paths ：部分持续状态的任何路径的数组。如果没有路径给出，完整的状态是持久的。（默认：[]）
    reducer ：一个函数，将被调用来基于给定的路径持久化的状态。默认包含这些值。
    subscriber ：一个被调用来设置突变订阅的函数。默认为store => handler => store.subscribe(handler)
    storage ：而不是（或与）getState和setState。默认为localStorage。
    getState ：将被调用以重新水化先前持久状态的函数。默认使用storage。
    setState ：将被调用来保持给定状态的函数。默认使用storage。
    filter ：将被调用来过滤将setState最终触发存储的任何突变的函数。默认为() => true*/
    createPersistedstate({
      key:'user',// 存数据的key名   自定义的  要有语义化
      // paths: ['loginModule'] // 要把那些模块加入缓存
    }) 
  ]
})

export{store}