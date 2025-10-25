from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    pass
    
class Library(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    author= models.CharField( max_length=50)
    title = models.CharField( max_length=50)
    preview = models.CharField( max_length=50)
    info = models.CharField( max_length=50)
    pages = models.IntegerField()
    category = models.CharField( max_length=50)
    description = models.CharField( max_length=900)

class Library_on_topic(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    author= models.CharField( max_length=50)
    title = models.CharField( max_length=50)
    preview = models.CharField( max_length=50)
# Create your models here.
