from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name = 'index'),
    path("login", views.login_user,name = 'login'),
    path('login_view', views.login_view, name = 'login_view'),
    path('logout', views.logout_user, name = 'logout'),
    path('register_view', views.register_view, name='register_view'),
    path('register', views.register, name='register'),
    path('topics', views.topics, name = 'topics'),
    path('books', views.books, name = 'books'),
    path('add_book/', views.add_book , name='add_book'),
    path('add_topic/', views.add_topic, name='add_topic'),
    path('my_library', views.library, name = 'library'),
    path('my_topic_lib', views.topic_library, name="topic_lib"),
    path('delete_it/<str:book_id>/', views.delete, name="delete_it"),
    path('delete_topic/<str:book_id>/', views.delete_topic, name="delete_topic")
]

   
