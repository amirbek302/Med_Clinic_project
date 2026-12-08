from rest_framework import permissions

class ReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.method in permissions.SAFE_METHODS


class IsAuthenticatedUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)


class HasModelPermission(permissions.BasePermission):
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False

        model = view.queryset.model

        if request.method in permissions.SAFE_METHODS:
            action = 'view'
        elif request.method == 'POST':
            action = 'add'
        elif request.method in ['PUT', 'PATCH']:
            action = 'change'
        elif request.method == 'DELETE':
            action = 'delete'
        else:
            return False

        permission = f'{model._meta.app_label}.{action}_{model._meta.model_name}'

        return request.user.has_perm(permission)
