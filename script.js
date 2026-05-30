
function downloadCV(){
    const link = document.createElement('a');
    link.href = 'Siva_Surya_CV.pdf';
    link.download = 'Siva_Surya_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

function hireMe(){
    window.location.href = 'mailto:sivasuryaabd17@gmail.com';
}

function project(){
    let handle=document.ge
}