function ghotok(patri,name){
patri(name)
}

const patri = function (name){
    console.log("okay patri call korsi",name)
}

const patri2 = function (name){
    console.log("okay patri2 call korsi",name)
}

const patri3 = function (name){
    console.log("okay patri3 call korsi",name)
}

ghotok (patri, "hero alam")
ghotok (patri2, "Masud")