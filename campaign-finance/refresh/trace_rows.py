#!/usr/bin/env python3
"""
trace_rows.py — AUTO-B: explains a data refresh row by row, or stops it (PS-85).

Compares a data file before and after a refresh. Every contribution and every outside-spending
row the refresh ADDED must be in the State Board of Elections' own file, with the same
committee, date and amount (and, for outside spending, the same filing and side). A row that is
not there stops the refresh. Rows that went away are totalled for the summary: an amended
report replaces an earlier one, so some always do.

  trace(old, new, receipts, expenditures) -> dict, read by refresh.py
"""
from __future__ import annotations
import collections, re


def _rows(d, key):
    v = d.get(key) or []
    return v if isinstance(v, list) else list(v.values())


def _cents(x):
    """Cents. A field that is not a number (a source row broken by a stray tab) matches nothing."""
    try:
        return int(round(float(x or 0) * 100))
    except ValueError:
        return None


def _sbe(d):
    out = {}
    for c in _rows(d, "committees"):
        out[c["id"]] = str(c.get("sbe_committee_id") or "")
    return out


def _ckey(r, sbe):
    return (sbe.get(r["committee_id"], ""), (r.get("date") or "")[:10], _cents(r["amount"]))


def _ekey(r):
    return (re.search(r"(\d+)$", r["spender_committee_id"])[1], str(r.get("filed_doc_id")),
            (r.get("date") or "")[:10], _cents(r["amount"]), r.get("stance"))


def _scan(path, want_ids, cols):
    """Yields dicts of the wanted columns for the wanted committees."""
    with open(path, encoding="utf-8", errors="replace", newline="") as f:
        head = f.readline().rstrip("\r\n").lstrip("\ufeff").split("\t")
        ix = [head.index(c) for c in cols]
        ci, top = head.index("CommitteeID"), max(ix)
        for ln in f:
            p = ln.split("\t")
            if len(p) > top and p[ci] in want_ids:
                yield [p[i].strip() for i in ix]


def _added(old, new, key):
    a, b = collections.Counter(map(key[0], old)), collections.defaultdict(list)
    for r in new:
        b[key[1](r)].append(r)
    add, gone = [], []
    for k, rs in b.items():
        if len(rs) > a[k]:
            add.append((k, rs[a[k]:], len(rs)))
    for k, n in a.items():
        if n > len(b.get(k, ())):
            gone.append((k, n - len(b.get(k, ()))))
    return add, gone


def trace(old, new, receipts, expenditures):
    so, sn = _sbe(old), _sbe(new)
    cadd, cgone = _added(_rows(old, "contributions"), _rows(new, "contributions"),
                         (lambda r: _ckey(r, so), lambda r: _ckey(r, sn)))
    eadd, egone = _added(_rows(old, "independent_expenditures"), _rows(new, "independent_expenditures"),
                         (_ekey, _ekey))
    raw = collections.Counter()
    for cid, d, amt, loan in _scan(receipts, {k[0] for k, _, _ in cadd}, ["CommitteeID", "RcvDate", "Amount", "LoanAmount"]):
        raw[(cid, d[:10], _cents(amt))] += 1
        if _cents(loan) and _cents(loan) != _cents(amt):
            raw[(cid, d[:10], _cents(loan))] += 1
    rawe = collections.Counter()
    for cid, doc, d, amt, sup, opp in _scan(expenditures, {k[0] for k, _, _ in eadd},
                                            ["CommitteeID", "FiledDocID", "ExpendedDate", "Amount", "Supporting", "Opposing"]):
        for st, on in (("support", sup), ("oppose", opp)):
            if on.lower() in ("true", "1"):
                rawe[(cid, doc, d[:10], _cents(amt), st)] += 1
    missing = [("contribution", k, n, raw[k]) for k, _, n in cadd if raw[k] < n]
    missing += [("outside spending", k, n, rawe[k]) for k, _, n in eadd if rawe[k] < n]
    return {"contributions": [r for _, rs, _ in cadd for r in rs],
            "spending": [r for _, rs, _ in eadd for r in rs],
            "contributions_gone": [(k, n) for k, n in cgone], "spending_gone": [(k, n) for k, n in egone],
            "missing": missing}


def self_test():
    import os, tempfile
    d = tempfile.mkdtemp()
    rec, ex = os.path.join(d, "r"), os.path.join(d, "e")
    with open(rec, "w") as f:
        f.write("ID\tCommitteeID\tRcvDate\tAmount\tLoanAmount\n1\t7\t2027-01-02 00:00:00\t500\t0\n2\t7\t2027-01-03 00:00:00\t0\t900\n")
    with open(ex, "w") as f:
        f.write("ID\tCommitteeID\tFiledDocID\tExpendedDate\tAmount\tSupporting\tOpposing\n1\t9\t55\t2027-01-02 00:00:00\t80.5\tTrue\tFalse\n")
    com = {"c": {"id": "c", "sbe_committee_id": "7"}}
    g = lambda a, day: {"committee_id": "c", "amount": a, "date": day}
    s = lambda a, st: {"spender_committee_id": "ie-committee-9", "filed_doc_id": "55", "date": "2027-01-02", "amount": a, "stance": st}
    D = lambda c, i: {"committees": com, "contributions": c, "independent_expenditures": i}
    run = lambda o, n: trace(o, n, rec, ex)
    cases = [
        ("new rows in the state's file are explained", lambda: not run(D([], []), D([g(500, "2027-01-02"), g(900, "2027-01-03")], [s(80.5, "support")]))["missing"]),
        ("a gift with another amount stops", lambda: len(run(D([], []), D([g(501, "2027-01-02")], []))["missing"]) == 1),
        ("a gift counted twice stops", lambda: len(run(D([], []), D([g(500, "2027-01-02")] * 2, []))["missing"]) == 1),
        ("outside spending on the other side stops", lambda: len(run(D([], []), D([], [s(80.5, "oppose")]))["missing"]) == 1),
        ("rows that left are counted", lambda: run(D([g(500, "2027-01-02")], []), D([], []))["contributions_gone"] == [(("7", "2027-01-02", 50000), 1)]),
    ]
    bad = [n for n, f in cases if not f()]
    for n, _ in cases:
        print(("  FAIL " if n in bad else "  PASS ") + n)
    print("SELF-TEST: " + ("FAIL" if bad else "PASS"))
    return 1 if bad else 0


if __name__ == "__main__":
    import sys
    sys.exit(self_test())
