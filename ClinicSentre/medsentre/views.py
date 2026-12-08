from django.shortcuts import render
from rest_framework import generics

from django.contrib.auth.models import User
from .models import Doctors, Appointment, ClinicNews
from .serializers import DoctorsSerializer, AppointmentSerializer, ClinicNewsSerializer, UserSerializer
from .permissions import ReadOnly, IsAuthenticatedUser, HasModelPermission

# Create your views here.

# ------------ 1st get ---------------#
class DoctorsApiView(generics.ListAPIView):
    queryset = Doctors.objects.all()
    serializer_class = DoctorsSerializer
    permission_classes = (ReadOnly,)

class ClinicNewsApiView(generics.ListAPIView):
    queryset = ClinicNews.objects.all()
    serializer_class = ClinicNewsSerializer
    permission_classes = (ReadOnly,)

# ------------ 1st  get ---------------#

# ------------ 2nd post ---------------#
class AppointmentsApiView(generics.ListAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = (IsAuthenticatedUser,)

    def get_queryset(self):
        if self.request.user.has_perm('medsentre.view_appointment'):
            return Appointment.objects.all()

        return Appointment.objects.filter(user=self.request.user)

class AppointmentCreateApiView(generics.CreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = (IsAuthenticatedUser,)

class UserApiView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    permission_classes = (IsAuthenticatedUser,)

    def get_object(self):
        return self.request.user

# ------------ 2nd post ---------------#

# ------------ 3rd put/patch |delete ---------------#

class DoctorCreateApiView(generics.CreateAPIView):
    queryset = Doctors.objects.all()
    serializer_class = DoctorsSerializer
    permission_classes = (HasModelPermission,)

class DoctorUpdateApiView(generics.UpdateAPIView):
    queryset = Doctors.objects.all()
    serializer_class = DoctorsSerializer
    permission_classes = (HasModelPermission,)

class DoctorDeleteApiView(generics.DestroyAPIView):
    queryset = Doctors.objects.all()
    serializer_class = DoctorsSerializer
    permission_classes = (HasModelPermission,)

# ----------------------------------
class ClinicNewsCreateApiView(generics.CreateAPIView):
    queryset = ClinicNews.objects.all()
    serializer_class = ClinicNewsSerializer
    permission_classes = (HasModelPermission,)

class ClinicNewsUpdateApiView(generics.UpdateAPIView):
    queryset = ClinicNews.objects.all()
    serializer_class = ClinicNewsSerializer
    permission_classes = (HasModelPermission,)

class ClinicNewsDeleteApiView(generics.DestroyAPIView):
    queryset = ClinicNews.objects.all()
    serializer_class = ClinicNewsSerializer
    permission_classes = (HasModelPermission,)

# ----------------------------------
class AppointmentUpdateApiView(generics.UpdateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = (HasModelPermission,)

class AppointmentDeleteApiView(generics.DestroyAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = (HasModelPermission,)

# ------------ 3rd put/patch |delete ---------------#