from rest_framework.views import APIView
from rest_framework.response import Response


class HealthCheckView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        return Response({
            "status": "online",
            "project": "CyberGuardian AI",
            "version": "1.0.0",
            "message": "Backend is running successfully"
        })