from django.shortcuts import render, redirect
from django.http import HttpResponse, HttpResponseRedirect
from django.contrib.auth import authenticate, login, logout
from .models import User , Library, Library_on_topic
from django.urls import reverse
import json
import re
from django.http import JsonResponse
from django.shortcuts import render, get_object_or_404


# Create your views here.
def index(request):
    return render(request, 'store/index.html')


def login_view(request):
    return render(request, 'store/login.html')

def login_user(request) :
    if request.method == 'POST' :
        username = request.POST['username']
        password = request.POST['password']
        
        user = authenticate(request, username = username, password = password)
        
        if user is not None :
            login(request, user)
            return redirect('index')
        
        else:
            error = 'invalid name or password '
            return render(request, 'store/login.html',{
                'message' : error
            })
            
    else:
        return render (request, 'store/error.html', {
            'message' : 'LOG IN FIRST WITH THE REQUIREMENTS'
        })
    
def logout_user(request) :
    logout(request)
    return HttpResponseRedirect(reverse('index'))
        
def register_view(request):
    return render(request, 'store/Register.html')

def register(request) :
    if request.method == 'POST' :
        username = request.POST['username']
        email = request.POST['email']
        password =request.POST['password']
        print(password)
        confirmed_password =request.POST['confirmed_password']
        print(confirmed_password)
        
        if password != confirmed_password:
            return render(request, 'store/Register.html', {
                'message' :" Password mismatch"
            })
            
        if User.objects.filter( username = username).exists():
             return render(request, 'store/Register.html',{
                 'message' : 'User already exists' 
             })
             
             
        new_user =User.objects.create_user(username, email, password)
        new_user.save()
        login(request, new_user)
        return HttpResponseRedirect(reverse('index'))


    else:
        return render(request, 'store/error.html',{
            'message': 'not allowed'
        })
    
def topics(request) :
    return render(request, 'store/topics.html')

def books(request):
    return render(request, 'store/Books.html')


def library(request) :
    if request.user.is_authenticated :
        books = Library.objects.filter(user = request.user)
        return render(request, 'store/library.html',{
            "books" :books,
            
        })
    
def add_book(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        title = data.get('title')
        author =data.get('author')
        preview= data.get('preview')
        info =data.get('info')
        pages = data.get('pages')
        category  =data.get('Category')
        description =data.get('description')
        
        match = re.search(r'href=[\'"]?([^\'" >]+)', preview)
        url = preview
        if match:
            url = match.group(1)
            print(url)
        if Library.objects.filter(user = request.user, title = title, author = author).exists():
            return JsonResponse({
                "message" : "Already added"
            })
        books=Library(
                title = title,
                author = author ,
                preview = url,
                info = info,
                pages = pages,
                category = category,
                description = description ,
                user = request.user
                )

        books.save()
        return JsonResponse({
            "message" :f"{title} added"
        })
    
    return JsonResponse({
        "message" : "somthing went wrong "
    })

def delete(request, book_id):
    if request.method =="POST":
        description_id = book_id
        delete_me = get_object_or_404(Library,user = request.user,id = book_id )
        delete_me.delete()
        return redirect('library')
    else:
        return render(request,"store/Error.html")
    
def add_topic(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        title = data.get('title')
        author =data.get('author')
        preview= data.get('preview')
        
        
        match = re.search(r'href=[\'"]?([^\'" >]+)', preview)
        url = preview
        if match:
            url = match.group(1)
            print(url)
        if Library_on_topic.objects.filter(user = request.user, title = title, author = author).exists():
            return JsonResponse({
                "message" : "Already added"
            })
        books=Library_on_topic(
                title = title,
                author = author ,
                preview = url,
                user = request.user
                )

        books.save()
        return JsonResponse({
            "message" :f"{title} added"
        })
    
    return JsonResponse({
        "message" : "somthing went wrong "
    })

def delete_topic(request, book_id):
    if request.method =="POST":
        description_id = book_id
        delete_me = get_object_or_404(Library_on_topic,user = request.user,id = book_id )
        delete_me.delete()
        return redirect('topic_lib')
    else:
        return render(request,"store/Error.html")
    
def topic_library(request):
    if request.user.is_authenticated:
        topics = Library_on_topic.objects.filter(user = request.user)
        return render(request, "store/Topic_lib.html",{
            "message": topics
        })
    
    return  render(request, "stores/error.html",{
        'message' : "LOG IN "
    })

        



        
             
             
        
        
        
    
