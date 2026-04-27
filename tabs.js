let change=(tabs)=>{
    document.querySelectorAll('.para').forEach(content =>{
        content.classList.remove('show')
    })

    let showpara=document.querySelector(`#${tabs}`)
    showpara.classList.add('show')
}