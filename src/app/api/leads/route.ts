import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { query, ensureLeadColumns, TABLE_PREFIX } from "@/db/mysql";
const { scoreLead } = require("@/backend/lead_scoring");

const INDIAN_PHONE_RE = /^(\+91[\-\s]?)?[6-9]\d{9}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      phone,
      email,
      address,
      location,
      property_type,
      project_type,
      site_stage,
      property_size,
      rooms,
      design_style,
      budget,
      timeline,
      start_date,
      completion_date,
      requirements,
      source,
    } = body || {};

    if (!name || !phone) {
      return NextResponse.json({ detail: "Name and phone number are required." }, { status: 400 });
    }

    const cleanPhone = String(phone).replace(/\s+/g, "");
    if (!INDIAN_PHONE_RE.test(cleanPhone)) {
      return NextResponse.json({ detail: "Enter a valid Indian phone number" }, { status: 400 });
    }

    await ensureLeadColumns();

    const formattedTimeline =
      timeline ||
      (start_date && completion_date
        ? `${start_date} to ${completion_date}`
        : start_date
          ? `Start: ${start_date}`
          : completion_date
            ? `Deadline: ${completion_date}`
            : null);

    const effectivePropertyType = property_type || site_stage || null;
    const effectiveProjectType =
      project_type || (site_stage === "Renovation Project" ? "Renovation Project" : "Interior Design Inquiry");

    const fields = {
      name,
      phone,
      email,
      location,
      property_type: effectivePropertyType,
      project_type: effectiveProjectType,
      property_size,
      rooms,
      design_style,
      budget,
      timeline: formattedTimeline,
      requirements,
    };
    const { score, tier } = scoreLead(fields);
    const leadId = uuidv4();
    const leadsTable = `${TABLE_PREFIX}leads`;

    await query(
      `INSERT INTO ${leadsTable} (id, name, phone, email, address, location, property_type, project_type, site_stage, property_size, rooms, design_style, budget, timeline, start_date, completion_date, requirements, lead_score, lead_tier, lead_status, source) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        leadId,
        name,
        phone,
        email || null,
        address || null,
        location || null,
        effectivePropertyType,
        effectiveProjectType,
        site_stage || null,
        property_size || null,
        rooms || null,
        design_style || null,
        budget || null,
        formattedTimeline,
        start_date || null,
        completion_date || null,
        requirements || null,
        score,
        tier,
        "Enquired",
        source || "Contact Form",
      ]
    );

    const inserted: any = await query(`SELECT * FROM ${leadsTable} WHERE id = ?`, [leadId]);
    return NextResponse.json(inserted[0], { status: 201 });
  } catch (err) {
    console.error("Create lead error:", err);
    return NextResponse.json({ detail: "Failed to submit lead request." }, { status: 500 });
  }
}
