export const fetchCategory = (type,productCategory = [],categoryName) => {
    if(type === "select"){

        return {
            type,
            productCategory
        }
    }
    else if(type === "un-select"){
        return {
            type,
            categoryName
        }
    }

    else if(type === "arrange"){
        return {
            type
            
        }
    }
}