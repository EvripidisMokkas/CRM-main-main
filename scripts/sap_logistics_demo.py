#!/usr/bin/env python3
"""SAP-inspired logistics functions for the static CRM demo.

This script intentionally uses only Python's standard library so it can run in a
simple static-app environment. It models common ERP/SAP logistics workflows:

- ATP (available-to-promise) checks for sales order items.
- MRP-style replenishment proposals when projected stock falls below reorder
  points.
- Purchase order receiving status.
- Outbound delivery workload for picking, packing, and shipping.
"""

from __future__ import annotations

import argparse
import json
from dataclasses import asdict, dataclass
from datetime import date
from typing import Iterable

TODAY = date(2026, 5, 30)


@dataclass(frozen=True)
class Material:
    id: str
    sku: str
    description: str
    plant: str
    storage_location: str
    available_qty: int
    reserved_qty: int
    reorder_point: int
    safety_stock: int
    unit_cost: float

    @property
    def projected_qty(self) -> int:
        return self.available_qty - self.reserved_qty


@dataclass(frozen=True)
class SalesOrderItem:
    material_id: str
    quantity: int


@dataclass(frozen=True)
class SalesOrder:
    id: str
    customer: str
    requested_delivery_date: str
    items: tuple[SalesOrderItem, ...]


@dataclass(frozen=True)
class PurchaseOrder:
    id: str
    vendor: str
    material_id: str
    ordered_qty: int
    received_qty: int
    expected_receipt_date: str


@dataclass(frozen=True)
class Delivery:
    id: str
    sales_order_id: str
    customer: str
    status: str
    planned_ship_date: str
    handling_unit_count: int


MATERIALS = (
    Material('mat-sensor-kit', 'MAT-100248', 'Industrial sensor starter kit', '1000', 'A1-04', 184, 92, 120, 80, 148.0),
    Material('mat-control-panel', 'MAT-200771', 'Control panel enclosure', '2000', 'B3-19', 46, 38, 60, 30, 420.0),
    Material('mat-service-bundle', 'SRV-440012', 'Installation service bundle', '1000', 'SERV', 24, 18, 12, 8, 950.0),
)

SALES_ORDERS = (
    SalesOrder(
        'so-50000124',
        'Northstar Ltd',
        '2026-06-04',
        (SalesOrderItem('mat-sensor-kit', 60), SalesOrderItem('mat-control-panel', 24)),
    ),
    SalesOrder('so-50000131', 'Acme Corp', '2026-06-12', (SalesOrderItem('mat-service-bundle', 6),)),
)

PURCHASE_ORDERS = (
    PurchaseOrder('po-45000981', 'Midwest Components', 'mat-control-panel', 100, 40, '2026-06-02'),
    PurchaseOrder('po-45000988', 'InstallPro Services', 'mat-service-bundle', 20, 0, '2026-06-08'),
)

DELIVERIES = (
    Delivery('dlv-80004501', 'so-50000124', 'Northstar Ltd', 'Picking in progress', '2026-06-01', 5),
    Delivery('dlv-80004514', 'so-50000131', 'Acme Corp', 'Blocked before pick', '2026-06-10', 0),
)


def material_index(materials: Iterable[Material]) -> dict[str, Material]:
    return {material.id: material for material in materials}


def run_atp(sales_orders: Iterable[SalesOrder], materials: Iterable[Material]) -> list[dict[str, object]]:
    """Confirm order quantities against projected stock."""
    stock = material_index(materials)
    confirmations: list[dict[str, object]] = []

    for order in sales_orders:
        for item in order.items:
            material = stock[item.material_id]
            confirmed_qty = min(item.quantity, max(material.projected_qty, 0))
            confirmations.append(
                {
                    'sales_order': order.id,
                    'customer': order.customer,
                    'sku': material.sku,
                    'requested_qty': item.quantity,
                    'confirmed_qty': confirmed_qty,
                    'shortage_qty': item.quantity - confirmed_qty,
                    'requested_delivery_date': order.requested_delivery_date,
                }
            )
    return confirmations


def run_mrp(materials: Iterable[Material]) -> list[dict[str, object]]:
    """Create replenishment proposals for materials below reorder policy."""
    proposals: list[dict[str, object]] = []

    for material in materials:
        target_qty = material.reorder_point + material.safety_stock
        proposal_qty = max(target_qty - material.projected_qty, 0)
        if proposal_qty:
            proposals.append(
                {
                    'material_id': material.id,
                    'sku': material.sku,
                    'plant': material.plant,
                    'projected_qty': material.projected_qty,
                    'proposal_qty': proposal_qty,
                    'estimated_value': round(proposal_qty * material.unit_cost, 2),
                }
            )
    return proposals


def summarize_receipts(purchase_orders: Iterable[PurchaseOrder], materials: Iterable[Material]) -> list[dict[str, object]]:
    stock = material_index(materials)
    return [
        {
            'purchase_order': po.id,
            'vendor': po.vendor,
            'sku': stock[po.material_id].sku,
            'open_qty': po.ordered_qty - po.received_qty,
            'received_percent': round(po.received_qty / po.ordered_qty * 100),
            'expected_receipt_date': po.expected_receipt_date,
        }
        for po in purchase_orders
    ]


def summarize_deliveries(deliveries: Iterable[Delivery]) -> dict[str, object]:
    delivery_list = list(deliveries)
    return {
        'open_deliveries': len(delivery_list),
        'handling_units_to_process': sum(delivery.handling_unit_count for delivery in delivery_list),
        'blocked_deliveries': [delivery.id for delivery in delivery_list if 'Blocked' in delivery.status],
        'next_ship_date': min(delivery.planned_ship_date for delivery in delivery_list),
    }


def build_logistics_snapshot() -> dict[str, object]:
    return {
        'generated_at': TODAY.isoformat(),
        'available_to_promise': run_atp(SALES_ORDERS, MATERIALS),
        'mrp_proposals': run_mrp(MATERIALS),
        'receiving': summarize_receipts(PURCHASE_ORDERS, MATERIALS),
        'delivery_workload': summarize_deliveries(DELIVERIES),
        'materials': [asdict(material) for material in MATERIALS],
    }


def main() -> None:
    parser = argparse.ArgumentParser(description='Run SAP-style logistics functions for the CRM demo.')
    parser.add_argument('--json', action='store_true', help='print the full logistics snapshot as JSON')
    args = parser.parse_args()

    snapshot = build_logistics_snapshot()
    if args.json:
        print(json.dumps(snapshot, indent=2))
        return

    print('SAP-style logistics snapshot')
    print(f"Generated: {snapshot['generated_at']}")
    print(f"MRP proposals: {len(snapshot['mrp_proposals'])}")
    print(f"Open deliveries: {snapshot['delivery_workload']['open_deliveries']}")
    print(f"Handling units to process: {snapshot['delivery_workload']['handling_units_to_process']}")


if __name__ == '__main__':
    main()
