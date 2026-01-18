let filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    constrat:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    exposure:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
}
const imageCanvas=document.querySelector("#image-canvas")
const imageInput=document.querySelector("#image-input")
const resetButton=document.querySelector("#reset-btn")
const downloadButton=document.querySelector("#download-btn")
const filtersContainer=document.querySelector('.filters')
const canvaCtx=imageCanvas.getContext("2d")
const imagePlaceholder=document.querySelector(".placeholder")
const presetContainer=document.querySelector(".presets")
let file=null
let image=null

function  createFilterElement(name,unit="%",value,min,max){
    const div=document.createElement("div")
    div.classList.add("filter")
    const input=document.createElement("input")
    input.type="range"
    input.min=min
    input.max=max
    input.value=value
    input.id=name
    const p=document.createElement("p")
    p.innerText=name
    div.appendChild(p)
    div.appendChild(input)
    
    input.addEventListener("input",(e)=>{
        filters[name].value=input.value
        applyfilter()
    })
    return div
}
 
function createFilter(){

    Object.keys(filters).forEach(key=>{
        const filterElement=createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max)
        filtersContainer.appendChild(filterElement)
    })
}
createFilter()

imageInput.addEventListener("change",(e)=>{
    imageCanvas.style.display="block"
      imagePlaceholder.style.display="none"
       const file=e.target.files[0]
       const img=new Image()
       img.src=URL.createObjectURL(file)
     
       img.onload=()=>{
        image=img
        imageCanvas.width=img.width
        imageCanvas.height=img.height
        canvaCtx.drawImage(img,0,0)
       }
})

function applyfilter(){
    canvaCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height)
    canvaCtx.filter=`brightness(${filters.brightness.value}${filters.brightness.unit})`
    canvaCtx.filter+=` contrast(${filters.constrat.value}${filters.constrat.unit})`
    canvaCtx.filter+=` saturate(${filters.saturation.value}${filters.saturation.unit})`
    canvaCtx.filter+=` hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})`
    canvaCtx.filter+=` blur(${filters.blur.value}${filters.blur.unit})`
    canvaCtx.filter+=` grayscale(${filters.grayscale.value}${filters.grayscale.unit})`
    canvaCtx.filter+=` sepia(${filters.sepia.value}${filters.sepia.unit})`
    canvaCtx.filter+=` opacity(${filters.opacity.value}${filters.opacity.unit})`
    canvaCtx.filter+=` invert(${filters.invert.value}${filters.invert.unit})`
    canvaCtx.drawImage(image,0,0)
}

resetButton.addEventListener("click",()=>{
    filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    constrat:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    exposure:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
   }
applyfilter()
   filtersContainer.innerHTML=""
    createFilter()
})
downloadButton.addEventListener("click",()=>{
    // const filename=prompt("Enter file name")
    // if(!filename) return;
    const link=document.createElement("a")
    link.download='edited-image.png'
    link.href=imageCanvas.toDataURL()
    link.click()
  
})

const presets = {
    normal: {
        brightness: 100,
        constrat: 100,
        exposure: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    drama: {
        brightness: 95,
        constrat: 140,
        exposure: 110,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 105,
        constrat: 110,
        exposure: 95,
        saturation: 80,
        hueRotation: 10,
        blur: 1,
        grayscale: 10,
        sepia: 40,
        opacity: 100,
        invert: 0
    },

    oldSchool: {
        brightness: 110,
        constrat: 90,
        exposure: 100,
        saturation: 70,
        hueRotation: 5,
        blur: 2,
        grayscale: 20,
        sepia: 60,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightness: 115,
        constrat: 80,
        exposure: 100,
        saturation: 70,
        hueRotation: 0,
        blur: 1,
        grayscale: 10,
        sepia: 15,
        opacity: 100,
        invert: 0
    },

    coolTone: {
        brightness: 100,
        constrat: 115,
        exposure: 105,
        saturation: 110,
        hueRotation: 200,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warmTone: {
        brightness: 105,
        constrat: 110,
        exposure: 105,
        saturation: 115,
        hueRotation: 30,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    cinematic: {
        brightness: 95,
        constrat: 150,
        exposure: 105,
        saturation: 110,
        hueRotation: 320,
        blur: 0,
        grayscale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0
    },
    
    neonPop: {
        brightness: 110,
        constrat: 180,
        exposure: 115,
        saturation: 200,
        hueRotation: 160,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    solarBlast: {
    brightness: 130,
    constrat: 170,
    exposure: 150,
    saturation: 140,
    hueRotation: 45,
    blur: 1,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 25
},
frozenNeon: {
    brightness: 100,
    constrat: 170,
    exposure: 110,
    saturation: 160,
    hueRotation: 210,
    blur: 1,
    grayscale: 10,
    sepia: 0,
    opacity: 100,
    invert: 5
},


    glitchAcid: {
        brightness: 90,
        constrat: 170,
        exposure: 120,
        saturation: 160,
        hueRotation: 300,
        blur: 2,
        grayscale: 0,
        sepia: 0,
        opacity: 95,
        invert: 20
    },
    

};
Object.keys(presets).forEach(presetName=>{
    const presetbutton=document.createElement("button")
    presetbutton.classList.add("btn")
    presetbutton.innerText=presetName
    presetContainer.appendChild(presetbutton)
    presetbutton.addEventListener("click",()=>{
        const preset=presets[presetName]
        Object.keys(preset).forEach(key=>{
            filters[key].value=preset[key]
        })
        applyfilter()
        filtersContainer.innerHTML=""
        createFilter()
})
})