
export const detailProduct = (state=[],action) => {
    switch(action.type){
        case "show":
            return action
        default:
            return state
    }
}