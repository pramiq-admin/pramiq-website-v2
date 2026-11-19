"""Confirmation emails for website form submissions, sent through the owner's Resend account."""
import asyncio
import html
import logging
import os

import resend

logger = logging.getLogger(__name__)


def _rows(picks: dict[str, list[str]]) -> list[tuple[str, str]]:
    return [(k, ", ".join(v)) for k, v in picks.items() if v]


def build_email(name: str, inquiry_type: str, organization: str, picks: dict[str, list[str]], message: str) -> dict:
    rows = [("Request", inquiry_type), ("Organization", organization), *_rows(picks)]
    if message:
        rows.append(("Your message", message))
    is_demo = inquiry_type.startswith("InspectionIQ")
    title = "Your InspectionIQ demo request" if is_demo else "Your request to PramIQ"
    lead = ("Thank you for booking an InspectionIQ demo. We'll prepare it on sample data that matches your selection below."
            if is_demo else "Thank you for contacting PramIQ. We've received your request.")
    table = "".join(
        f'<tr><td style="padding:10px 0;color:#6E6E73;font-size:13px;vertical-align:top;width:140px">{html.escape(k)}</td>'
        f'<td style="padding:10px 0;color:#1D1D1F;font-size:15px">{html.escape(v).replace(chr(10), "<br>")}</td></tr>'
        for k, v in rows
    )
    body = (
        '<div style="font-family:Inter,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;color:#1D1D1F">'
        '<p style="margin:0;color:#1C3FA0;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase">PramIQ Technologies</p>'
        f'<h1 style="margin:12px 0 0;font-size:26px;letter-spacing:-.02em">{html.escape(title)}</h1>'
        f'<p style="margin:20px 0 0;font-size:15px;line-height:1.6">Hi {html.escape(name)},</p>'
        f'<p style="margin:8px 0 0;font-size:15px;line-height:1.6">{lead} Our team will respond within 24 business hours.</p>'
        f'<table style="margin-top:24px;width:100%;border-top:1px solid #E5E5EA;border-collapse:collapse">{table}</table>'
        '<p style="margin:28px 0 0;font-size:13px;color:#6E6E73;line-height:1.6">PramIQ Technologies Private Limited · Noida, Uttar Pradesh, India<br>'
        'sales@pramiq.in · +91-9958107788 · www.pramiq.in</p></div>'
    )
    text = "\n".join([f"Hi {name},", "", f"{lead} Our team will respond within 24 business hours.", "",
                      *[f"{k}: {v}" for k, v in rows], "", "PramIQ Technologies Private Limited · sales@pramiq.in · +91-9958107788"])
    return {"subject": f"{title} — PramIQ", "html": body, "text": text}


async def send_confirmation(to: str, content: dict) -> str:
    resend.api_key = os.environ["RESEND_API_KEY"]
    params = {
        "from": f"PramIQ Technologies <{os.environ['MAIL_FROM']}>",
        "to": [to],
        "bcc": [os.environ["SALES_EMAIL"]],
        "reply_to": os.environ["SALES_EMAIL"],
        **content,
    }
    result = await asyncio.to_thread(resend.Emails.send, params)
    return result["id"]
