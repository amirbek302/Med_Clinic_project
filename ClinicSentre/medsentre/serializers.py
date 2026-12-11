from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Doctors, Appointment, ClinicNews, ClinicAlbum
from django.utils import timezone

from django.contrib.auth.password_validation import validate_password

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

    def validate_user_rating(self, value):
        if value is not None:
            appointment = self.instance

            if appointment and appointment.status_for_booking != 'Completed':
                raise serializers.ValidationError(
                    "Оценить можно только завершённую запись."
                )

        return value

class ClinicNewsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClinicNews
        fields = '__all__'

class ClinicAlbumSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClinicAlbum
        fields = '__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email')



class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        return user