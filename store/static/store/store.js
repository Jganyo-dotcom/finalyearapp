document.addEventListener('DOMContentLoaded', function(){
    // This is to query the info on the topic using the buttons
    let topic = document.querySelector('.topic')
    console.log('ready')
    document.querySelectorAll('.custom').forEach (function(button){
        button.onclick = function(){
            const area = this.dataset.info
            document.querySelector('.info').innerHTML = `<h1>Loading please wait ...<h1>`
            fetch(`https://dataverse.harvard.edu/api/search?q=${area}&type=dataset`)
    .then(response => response.json())
    .then(data =>{
        let info = data.data.items
        document.querySelector('.info').innerHTML = ''
       
      
        for ( let item of info){
            
             const name = item.name
             const writter = item.authors ? item.authors.join(','): 'not avaliable'
             
             const link = item.url || 'not available'
             
               newdiv = document.createElement('div')
               newbtn = document.createElement('button')
               newdiv.className = 'searches'
               newbtn.textContent = 'Add to Library';
               newbtn.className = "btn btn-sm btn-outline-primary mt-2 my-library"
               topic.innerHTML = area
               
    newdiv.innerHTML = `
            <strong>Title:</strong> <strong class="title">${name}</strong><br>
            <strong>Link:</strong> <strong class="preview_link"> <a href='${link}' target='_blank'>Click to preview</a></strong><br>
            <strong>Authors:</strong> <strong class="aurthor">${writter}</strong>
            `;


            newdiv.appendChild(newbtn)
            document.querySelector('.info').appendChild(newdiv)
            
        }
        
    })
    .catch(error =>
        console.error(
     error
        )
    )

    
        }
        
    })

    function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            // Does this cookie string begin with the name we want?
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

   // This is to add the book to your book library
    function add_to_library(div){
        if(!div){
            console.log('none found')
            return;
        }else{
        let title = div.querySelector('.title').innerHTML
        
        let author = div.querySelector('.aurthor').innerHTML
        let preview = div.querySelector('.preview_link').innerHTML
        let info = div.querySelector('.info_link').innerHTML
        let pages = div.querySelector('.pages').innerHTML
        let Category = div.querySelector('.cat').innerHTML
        
    
        let description = div.querySelector('.description').innerHTML
        const csrftoken = getCookie('csrftoken');
        fetch("/store/add_book/",{
            method : "POST",
            headers:{
                "Content-Type" : "application/json",
                "X-CSRFToken": csrftoken
            },
            body :JSON.stringify({
                title : title,
                author : author,
                preview: `<a href='${preview}'></a>`,
                info:`<a href='${info}'></a>`,
                pages :pages,
                Category : Category,
                description :description

            })
            
        })
        .then(response => response.json())
        .then(data=>{
            alert(`${data.message}`)
        })

    }
}

//for topic library 

function add_to_library_topic(div){
        if(!div){
            console.log('none found')
            return;
        }else{
        let title = div.querySelector('.title').innerHTML
        
        let author = div.querySelector('.aurthor').innerHTML 
        let preview = div.querySelector('.preview_link').innerHTML

        const csrftoken = getCookie('csrftoken');
        fetch("/store/add_topic/",{
            method : "POST",
            headers:{
                "Content-Type" : "application/json",
                "X-CSRFToken": csrftoken
            },
            body :JSON.stringify({
                title : title,
                author : author,
                preview: `<a href='${preview}'></a>`,
                
                
            })
            
        })
        .then(response => response.json())
        .then(data=>{
            alert(`${data.message}`)
        })

    }
}
      
    // This is the query using the search box for the topic
    const search_btn = document.querySelector('#searchtopic')
    if (search_btn){
        search_btn.onclick = function(){
        let area = document.querySelector('#search-text').value

        if (area.length < 2 ){
            alert('search box cant be empty!!!')
            return;
        }
        document.querySelector('.info').innerHTML = `<h1>Loading please wait ...<h1>`
            fetch(`https://dataverse.harvard.edu/api/search?q=${area}&type=dataset`)
            .then(response => response.json())
            .then(data =>{
                let info = data.data.items
                document.querySelector('.info').innerHTML = ''
            
            
                for ( let item of info){
                    
                    const name = item.name
                    const writter = item.authors ? item.authors.join(',') : 'not available'
                   
                    const link = item.url || 'not avalable'
                    
                    newdiv = document.createElement('div')
                    newdiv.className = 'searches'
                    newbtn = document.createElement('button')
                    newbtn.textContent = 'Add to Library'
                    newbtn.className = "btn btn-sm btn-outline-primary mt-2 my-library"
                    
            newdiv.innerHTML = `
            Title:<strong class="title"> ${name}</strong><br>
            Link: <strong class="preview_link"><a href="${link}" target="_blank" rel="noopener noreferrer">View Article</a></strong><br>
            Authors:<strong class="aurthor">${writter}</strong>
            ` ;
            


            newdiv.appendChild(newbtn)
            document.querySelector('.info').appendChild(newdiv)
                    
                }
                 document.querySelector('#search-text').value = '';
                 topic.innerHTML = area
                
            })
            .catch(error =>
                console.error(
            error
                )
            )

            }

    }

            // This is the querry on the book title using the search box
            let search_btn_two = document.querySelector("#searchbook-btn")
            if(search_btn_two){
            document.querySelector('#searchbook-btn').onclick = function(){
                let book_title = document.querySelector('#searchBook-value').value
                 

                if(book_title.trim() !== ''){
                    window.scrollTo({ top: 0, behavior: 'smooth' });

                    document.querySelector('.info_on_topic').innerHTML = `<h1>Loading please wait ...<h1>`
                    fetch(`https://www.googleapis.com/books/v1/volumes?q=${book_title}`)
                    .then(response =>response.json())
                    .then(data=>{
                        document.querySelector('.info_on_topic').innerHTML = ``
    
                    for (item of data.items){
                        let info =item.volumeInfo;
                        const title = info.title || 'not available';
                        const author = info.authors ? info.authors.join(',') : 'not available';
                        const preview_link = info.previewLink || 'no link available';
                        const info_link = info.infoLink ||'no link available'
                        const lang = info.language ||'not available';
                        const categories = info.categories ||'not available';
                        const description =info.description|| 'not available';
                        const pageCount = info.pageCount || 'not available';

                        let newdiv = document.createElement('div')
                        let newbtn = document.createElement('button')
                        newbtn.textContent = 'Add to library'
                        newbtn.className = "btn btn-sm btn-outline-primary mt-2 my-library"
                        newdiv.className = "i_contain_search_results"
                        newdiv.innerHTML = `
                        Title:<strong class="title"> ${title}</strong><br>
                        Author:<strong class="aurthor"> ${author}</strong><br>
                        Preview link:<strong class="preview_link"> <a href='${preview_link}' target='_blank'>Click to preview</a></strong><br>
                        Info link:<strong class="info_link"> <a href='${info_link}' target='_blank'>More info</a><br>
                        Language:<strong class="lang"> ${lang}</strong><br>
                        Category:<strong class="cat"> ${categories}</strong><br>
                        Total pages:<strong class="pages"> ${pageCount}</strong><br>
                        <hr>
                        Description: <strong class="description">${description}</strong>
                        `;

                        
                        newdiv.appendChild(newbtn)
                        document.querySelector('.info_on_topic').appendChild(newdiv)
                    }
                    document.querySelector('#searchBook-value').value ='';
                    document.querySelector('#book_title').innerHTML= book_title
                    
        })
        .catch(error=>{
            console.error('error :', error)
        })
                }else{
                    alert('search area cant be empty')
                }
                
            }
        }
                // This is the querry on the book title usong the buttons 
                document.querySelectorAll('.typeBook').forEach(button =>{
                let book_title =button.dataset.info
                button.onclick = function(){

                    document.querySelector('.info_on_topic').innerHTML = `<h1>Loading please wait ...<h1>`
                    fetch(`https://www.googleapis.com/books/v1/volumes?q=${book_title}`)
                    .then(response =>response.json())
                    .then(data=>{
                        document.querySelector('.info_on_topic').innerHTML = ``
    
                    for (item of data.items){
                        let info =item.volumeInfo;
                        const title = info.title || 'not available';
                        const author = info.authors ? info.authors.join(',') : 'not available';
                        const preview_link = info.previewLink || 'no link available';
                        const info_link = info.infoLink ||'no link available'
                        const lang = info.language ||'not available';
                        const categories = info.categories ||'not available';
                        const description =info.description|| 'not available';
                        const pageCount = info.pageCount || 'not available';

                        let newdiv = document.createElement('div')
                        let newbtn = document.createElement('button')
                        newdiv.className = 'searches'
                        newbtn.textContent = "Add to Library";
                        newbtn.className = "btn btn-sm btn-outline-primary mt-2 my-library";
                        newdiv.innerHTML = `
                        Title:<strong class="title"> ${title}</strong><br>
                        Author:<strong class="aurthor"> ${author}</strong><br>
                        Preview link:<strong class="preview_link"> <a href='${preview_link}' target='_blank'>Click to preview</a></strong><br>
                        Info link:<strong class="info_link"> <a href='${info_link}' target='_blank'>More info</a><br>
                        Language:<strong class="lang"> ${lang}</strong><br>
                        Category:<strong class="cat"> ${categories}</strong><br>
                        Total pages:<strong class="pages"> ${pageCount}</strong><br>
                        <hr>
                        Description: <strong class="description">${description}</strong>
                        `;

                        newdiv.appendChild(newbtn)
                        document.querySelector('.info_on_topic').appendChild(newdiv)
            
                    }
                    document.querySelector('#searchBook-value').value ='';
                    document.querySelector('#book_title').innerHTML= book_title
                    
        })
                    .catch(error=>{
                        console.error('error :', error)
                    })
                }
            
                

            })

           
// adding the said book to the library
let div = document.querySelector('.info_on_topic')
if(div){
document.querySelector('.info_on_topic').addEventListener('click', (e)=>{
    if(e.target.classList.contains('my-library')){
        let div = e.target.closest('.searches')
        if(!div){
            let div = e.target.closest('.i_contain_search_results')
            add_to_library(div)
        }else{add_to_library(div)}
        
        
        
    }
})
}

// adding the said topic to the library
 document.querySelector('.info').addEventListener('click', (e)=>{
    if(e.target.classList.contains('my-library')){
        let div = e.target.closest('.searches')
        if(!div){
            let div = e.target.closest('.searches')
            add_to_library_topic(div)
        }else{add_to_library_topic(div)}
        
        
        
    }
})
    
})