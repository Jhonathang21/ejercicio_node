export const suma= (a,b)=> a+b;
export const resta= (a,b)=> a-b;
export const muliplicacion= (a,b)=> a*b;
export const divi= (a,b)=> {
    if (b===0){
        return "no se puede dividir entre 0"
    }else{
        return a/b;
    }
} 
