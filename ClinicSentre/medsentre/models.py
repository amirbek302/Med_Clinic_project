from django.contrib.auth.models import User
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

# Create your models here.

class Doctors(models.Model):
    doctor_name = models.CharField(max_length=100)
    doctor_age = models.IntegerField()
    doctor_gender = models.CharField(max_length=100)
    doctor_profession = models.CharField(max_length=100)
    doctor_image = models.ImageField(upload_to='doctors/')

    def __str__(self):
        return str(self.doctor_name)

class Appointment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    user_doctor = models.ForeignKey(Doctors, on_delete=models.CASCADE)
    reason_for_booking = models.TextField()
    time_for_booking = models.DateTimeField()
    status_for_booking = models.CharField(max_length=20, default='Pending',
                                          choices=[
                                              ('Pending', 'Pending'),
                                              ('Completed', 'Completed'),
                                              ('Cancelled', 'Cancelled')
                                          ])
    user_rating = models.IntegerField(null=True, blank=True,
        validators=[
            MinValueValidator(1),
            MaxValueValidator(5)
        ]
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.reason_for_booking)

class ClinicNews(models.Model):
    news_title = models.CharField(max_length=100)
    news_description = models.TextField()
    publication_date = models.DateTimeField()
    image = models.ImageField(upload_to='news/')

    def __str__(self):
        return str(self.news_title)


class ClinicAlbum(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='clinic_album/')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title