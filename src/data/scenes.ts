import type { SceneId } from "./work";

/** Small product screens drawn in HTML. Static strings written by us, never user input. */
export const scenes: Record<SceneId, { cls: string; html: string }> = {
  build: {
    cls: "sc sc-build",
    html: "<div class=\"win\"><header><b>Lot 14, Riverside</b><span>Selections</span></header><div class=\"list\"><div class=\"r ok\"><b>Kitchen splashback</b><span>Glazed tile, sage</span><i>Approved</i></div><div class=\"r wait live\"><b>Ensuite floor</b><span>Terrazzo, warm grey</span><i>Checking cost</i></div><div class=\"r ok\"><b>Front door</b><span>Oak, clear finish</span><i>Approved</i></div><div class=\"r \"><b>Laundry tap</b><span>Brushed nickel</span><i>Not chosen</i></div><div class=\"r ok\"><b>Bedroom carpet</b><span>Wool, oatmeal</span><i>Approved</i></div></div></div><div class=\"ph\"><small>Homeowner</small><b>Ensuite floor</b><div class=\"sw\"><u style=\"background:#cfc7bb\"></u><u class=\"on\" style=\"background:#b9aa9a\"></u><u style=\"background:#7f8c84\"></u><u style=\"background:#3f4a50\"></u></div><em>Choose this tile</em></div><div class=\"note\"><small>Site supervisor</small><b>Ensuite floor is confirmed</b><span>Terrazzo, warm grey, 9.2 m². Lay from the door.</span></div>"
  },
  dental: {
    cls: "sc sc-dental",
    html: "<div class=\"win\"><header><b>Case 2207</b><span>Crown, upper left 6, shade A2</span></header><ol class=\"stg\"><li class=\"d\"><b>Received</b><span>Scan and form complete</span></li><li class=\"d\"><b>Design</b><span>Approved by the clinic</span></li><li class=\"n\"><b>Milling</b><span>In progress</span></li><li><b>Quality check</b><span>Next</span></li><li><b>Dispatch</b><span>Due Thursday</span></li></ol></div><svg class=\"tooth\" viewBox=\"0 0 200 220\"><defs><linearGradient id=\"tg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#a9dfe3\"/></linearGradient></defs><path fill=\"url(#tg)\" d=\"M100 34c-22-20-74-18-78 30-3 36 14 52 20 86 4 26 8 56 24 56 18 0 12-62 34-62s16 62 34 62c16 0 20-30 24-56 6-34 23-50 20-86-4-48-56-50-78-30z\"/><path fill=\"none\" stroke=\"#0b7c88\" stroke-opacity=\".35\" stroke-width=\"2\" d=\"M40 60c20 22 100 22 120 0M36 84c24 24 104 24 128 0M44 112c20 18 92 18 112 0M100 32v112\"/></svg><div class=\"note\"><small>Clinic view</small><b>Your case is being milled</b><span>Nobody had to call.</span></div>"
  },
  dealer: {
    cls: "sc sc-dealer",
    html: "<div class=\"win\"><header><b>Good evening, North Star Hardware</b><span>Your prices</span></header><div class=\"list\"><div class=\"r ok\"><b>Door hinge, 4 inch</b><span>48 boxes</span><i>In stock</i></div><div class=\"r ok\"><b>Lever handle, satin</b><span>30 sets</span><i>In stock</i></div><div class=\"r wait\"><b>Mortice lock</b><span>24 units</span><i>12 left</i></div><div class=\"r ok\"><b>Door closer</b><span>10 units</span><i>In stock</i></div></div><footer><span>Same as last month</span><em>Repeat this order</em></footer></div><div class=\"note\"><small>12:04 am</small><b>Order 3318 received</b><span>Picking starts at 8:00. Sales has a copy.</span></div>"
  },
  mobile: {
    cls: "sc sc-mobile",
    html: "<div class=\"phone\"><small>8:12 am</small><b>Today’s stops</b><div class=\"card on\"><b>House 24, Road 7</b><span>2 parcels, cash on delivery</span><em>Start</em></div><div class=\"card\"><b>City Dental</b><span>1 case, signature needed</span></div><div class=\"card\"><b>Green View School</b><span>3 boxes, back gate</span></div></div><div class=\"phone nd\"><small>Parent</small><b>Ayaan, class 4</b><div class=\"card on\"><b>At school since 7:52</b><span>Library book due Thursday</span></div><div class=\"card\"><b>Maths test: 18 out of 20</b><span>Teacher left a note</span></div></div>"
  },
  ai: {
    cls: "sc sc-ai",
    html: "<div class=\"chat\"><p class=\"in\">Hi, can I move my delivery to Friday? Order 1186</p><p class=\"out\">Friday is free between 10 and 1. Shall I move it?</p><p class=\"in\">Yes please</p></div><div class=\"note\"><small>Drafted for approval</small><b>Move order 1186 to Friday</b><span>Driver, invoice and customer will be told.</span><em>Approve</em></div>"
  },
  rescue: {
    cls: "sc sc-rescue",
    html: "<div class=\"old\"><header>ORDER ENTRY v3.1</header><p>CUST CODE <u></u></p><p>ITEM CODE <u></u></p><p>WH CODE <u></u></p><p>QTY/UOM <u></u></p><p>TERMS CD <u></u></p><s>F8=SAVE  F3=EXIT</s></div><div class=\"new\"><small>New order</small><b>Rahim Traders</b><div class=\"r ok\"><b>Ceiling fan, 56 inch</b><span>20</span><i>In stock</i></div><div class=\"r ok\"><b>Switch board</b><span>60</span><i>In stock</i></div><em>Send order</em></div>"
  }
};
