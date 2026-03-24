from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    email = models.EmailField(unique=True)
    name  = models.CharField(max_length=200)
    phone = models.CharField(max_length=15, blank=True)

    USERNAME_FIELD  = 'email'
    REQUIRED_FIELDS = ['username', 'name']

    def __str__(self):
        return self.email