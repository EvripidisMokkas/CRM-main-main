from django.urls import path

from . import views

urlpatterns = [
    path("", views.dashboard, name="dashboard"),
    path("sales/", views.sales_dashboard, name="sales_dashboard"),
    path("service/", views.service_dashboard, name="service_dashboard"),
    path("delivery/", views.delivery_dashboard, name="delivery_dashboard"),
    path("finance/", views.finance_dashboard, name="finance_dashboard"),
    path("governance/", views.governance_dashboard, name="governance_dashboard"),
    path("create/<str:kind>/", views.create_record, name="create_record"),
    path("deals/<int:pk>/approve/", views.approve_deal, name="approve_deal"),
    path("tickets/<int:pk>/resolve/", views.resolve_ticket, name="resolve_ticket"),
]
