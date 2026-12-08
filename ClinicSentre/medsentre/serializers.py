from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Doctors, Appointment, ClinicNews
from django.utils import timezone

class DoctorsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctors
        fields = '__all__'

class AppointmentSerializer(serializers.ModelSerializer):
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())

    class Meta:
        model = Appointment
        fields = '__all__'

    def validate_time_for_booking(self, value):
        if value < timezone.now():
            raise serializers.ValidationError(
                "Нельзя записаться на прошедшую дату."
            )

        return value

class ClinicNewsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClinicNews
        fields = '__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email')