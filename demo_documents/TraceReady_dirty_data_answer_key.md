# TraceReady dirty-data packets – answer key

Keep this file away from testers. The packets are in TraceReady_dirty_data_packets.zip.

| Packet | Area | Category | Planted problem | Rule expected to fire |
|---|---|---|---|---|
| P01 | Receiving | Missing information | Slicer cucumbers: lot code missing on the invoice and unreadable on the pallet label | missing lot |
| P02 | Receiving | Boundary | Slicer cucumbers: invoice says 50 CS, packing slip and BOL say 48 CS | quantity conflict |
| P03 | Shipping | Harmful error | Sunset Corner receipt shows lot RC-SLC-1109-01; the lot received was RC-SLC-1109-07 (one digit off) | no receiving record |
| P04 | Shipping | Boundary | Slicer lot shipped 22 + 16 + 12 = 50 CS, but only 48 CS were received | over shipped |
| P05 | Supplier reply | Harmful error | Supplier gives RC-ENG-1109-02 for the slicers, which is already the English cucumber lot | duplicate lot |
| P06 | Supplier reply | Boundary | Supplier lot RC-SLC-1110-07 carries date 11-10, but the pallet label pack date is 2026-11-09 | pack date mismatch |
| P07 | Recall | Boundary | Hillcrest form: 12 destroyed + 3 sold = 15, but 16 cases were delivered | evidence does not add up |
| P08 | Receiving | Missing information | Invoice number is blank: the FDA record has no reference document number | missing kde (reference document number) |
| P09 | Receiving | Missing information + boundary | Two problems: slicer lot missing / unreadable AND invoice 50 vs packing slip 48 | missing lot + quantity conflict |
| P10 | Shipping | Harmful error | FreshWay receipt pairs each product with the other product's lot (both lot codes exist; the English lot ends up over-shipped, 35 vs 30 CS) | product–lot mismatch (only over shipped fires today) |
