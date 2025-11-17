function create(){
    for(let i=1;i<=16;i++){
        const x=document.getElementById('div2');
        const y=document.createElement('div');
        x.append(y);
        y.setAttribute('id',i)
        y.setAttribute('class',"mike")
        
        for(let j=1;j<=16;j++){
            const b=document.getElementById(i);
            const po=document.createElement('button');
            b.append(po);
            po.setAttribute('class',"katran")
            
            
        }

    }
        smt();
       
    
     }

function smt(){
     const fr = document.querySelectorAll('.katran');
     fr.forEach(button=>{button.addEventListener('mouseover',()=>maik(button))});

}

function maik(button){
   const r=document.getElementById('col').value;
   console.log(r);
   button.style.backgroundColor=r;


}

function clearall(){
    const fr1 = document.querySelectorAll('.katran');
    fr1.forEach(button=>button.style.backgroundColor='lightBlue')
}

function kat(button){
    button.backgroundColor='light-blue';
}


   
    
