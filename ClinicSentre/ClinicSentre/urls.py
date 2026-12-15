"""
URL configuration for ClinicSentre project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
import os
from dotenv import load_dotenv
load_dotenv()

from medsentre import views as medsentere_views

from rest_framework_simplejwt.views import (TokenObtainPairView,
                                            TokenRefreshView)

urlpatterns = [
    path(f'{os.getenv("ADMIN_URL")}/', admin.site.urls),
    path('api/v1/news/', medsentere_views.ClinicNewsApiView.as_view()),
    path('api/v1/doctors/', medsentere_views.DoctorsApiView.as_view()),
    path('api/v1/albums/', medsentere_views.ClinicAlbumApiView.as_view()),
    path('api/v1/register/', medsentere_views.UserRegistrationApiView.as_view()),

    path('api/v2/appointment/', medsentere_views.AppointmentsApiView.as_view()),
    path('api/v2/appointment/create/', medsentere_views.AppointmentCreateApiView.as_view()),
    path('api/v2/user/', medsentere_views.UserApiView.as_view()),

    path('api/v3/appointment/update/<int:pk>/', medsentere_views.AppointmentUpdateApiView.as_view()),
    path('api/v3/appointment/delete/<int:pk>/', medsentere_views.AppointmentDeleteApiView.as_view()),

    path('api/v3/doctors/create/', medsentere_views.DoctorCreateApiView.as_view()),
    path('api/v3/doctors/update/<int:pk>/', medsentere_views.DoctorUpdateApiView.as_view()),
    path('api/v3/doctors/delete/<int:pk>/', medsentere_views.DoctorDeleteApiView.as_view()),

    path('api/v3/news/create/', medsentere_views.ClinicNewsCreateApiView.as_view()),
    path('api/v3/news/update/<int:pk>/', medsentere_views.ClinicNewsUpdateApiView.as_view()),
    path('api/v3/news/delete/<int:pk>/', medsentere_views.ClinicNewsDeleteApiView.as_view()),

    path('api/v3/albums/create/', medsentere_views.ClinicAlbumCreateApiView.as_view()),
    path('api/v3/albums/update/<int:pk>/', medsentere_views.ClinicAlbumUpdateApiView.as_view()),
    path('api/v3/albums/delete/<int:pk>/', medsentere_views.ClinicAlbumDeleteApiView.as_view()),

    path('api/v4/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/v4/token/refresh/', TokenRefreshView.as_view(), name='token_refresh')
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )