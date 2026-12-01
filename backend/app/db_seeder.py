"""Seeds all extra tables in SQLite with beginner-friendly + GEOVA dogfooding starter data."""
from app.db import session, init_db
from app.db_models import (
    ProjectRow,
    ForumPostRow,
    ProjectSquadRow,
    PrepSessionRow,
    LibraryResourceRow,
)
import datetime


def seed_all_tables():
    init_db()
    s = session()
    now = datetime.datetime.now(datetime.timezone.utc).isoformat()

    # 1. Seed Projects (Beginner-friendly + GEOVA itself so the team can dogfood)
    if s.query(ProjectRow).count() == 0:
        projects_seed = [
            ProjectRow(
                id="geova-platform",
                title="GEOVA Talent Platform (Our Build)",
                tagline="A simple space where students build projects together, track tasks, and learn step by step.",
                category="Web",
                status="In Development",
                image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
                creator={
                    "name": "GEOVA Builders",
                    "role": "Student Founders",
                    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
                },
                tags=["React", "FastAPI", "SQLite", "Tailwind"],
                problem="New learners and student teams get overwhelmed by complex job boards and complicated developer tools.",
                solution="We are building a clean, beginner-friendly workspace with real task tracking, simple guides, and project showcases.",
                key_features=[
                    "Simple role-based portals for Students, Schools, and Companies",
                    "Live SQLite database storing real projects, tasks, and notes",
                    "Beginner-friendly study checklist and practice questions",
                ],
                contribution="Full-stack UI design, FastAPI routes, and SQLite database persistence.",
                technologies=["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "SQLite"],
                gallery=["https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"],
                live_demo_url="http://localhost:5173",
                github_url="https://github.com/trezomulumba1-commits/geova-talent-ecosystem",
                created_at=now,
            ),
            ProjectRow(
                id="campus-study-planner",
                title="Campus Study Planner",
                tagline="A clean weekly checklist to organize class assignments and group study sessions.",
                category="Web",
                status="Validated",
                image="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80",
                creator={
                    "name": "Alex Mwansa",
                    "role": "First-Year Builder",
                    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
                },
                tags=["HTML", "CSS", "JavaScript", "SQLite"],
                problem="Students often miss small deadlines because class notes and tasks live across too many chats.",
                solution="One clean page showing today's tasks, due dates, and a simple done checkbox.",
                key_features=[
                    "Add tasks in two clicks",
                    "Color-coded due dates",
                    "Works cleanly on phone and laptop",
                ],
                contribution="Frontend layout, local storage sync, and basic REST endpoints.",
                technologies=["React", "Tailwind CSS", "FastAPI"],
                gallery=["https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80"],
                live_demo_url=None,
                github_url=None,
                created_at=now,
            ),
        ]
        s.add_all(projects_seed)

    # 2. Seed Forum Posts (Team Notes & Beginner Q&A)
    if s.query(ForumPostRow).count() == 0:
        forum_seed = [
            ForumPostRow(
                id="p-1",
                author_id="usr-student-001",
                author="GEOVA Team",
                author_avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
                role="Builder",
                category="Project Feedback",
                title="How we use this Notes board while building GEOVA",
                content="Whenever we decide on a UI change, find a bug, or learn something new, we drop a quick note here so both of us stay in sync without digging through long chat threads.",
                tags=["GEOVA", "DevLog", "Teamwork"],
                upvotes=5,
                replies_count=0,
                time_ago="Today",
                created_at=now,
            ),
            ForumPostRow(
                id="p-2",
                author_id="usr-student-002",
                author="Marcus Chen",
                author_avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
                role="Student Builder",
                category="Career Advice",
                title="Beginner tip: Start small — ship one working screen at a time",
                content="You do not need complex architecture to build something real. Pick one user problem, connect one form to one database table, test it, and improve it step by step.",
                tags=["Beginners", "Tips", "Learning"],
                upvotes=8,
                replies_count=0,
                time_ago="Yesterday",
                created_at=now,
            ),
        ]
        s.add_all(forum_seed)

    # 3. Seed Project Squads (GEOVA Build Team — ready to dogfood!)
    if s.query(ProjectSquadRow).count() == 0:
        squads_seed = [
            ProjectSquadRow(
                id="squad-geova-builders",
                name="GEOVA Development Squad",
                tagline="Building our clean, beginner-friendly career & project platform together.",
                icon="Layers",
                color="indigo",
                current_sprint="Prototyping",
                progress_percentage=33,
                members=[
                    {
                        "name": "Treasure (Lead)",
                        "role": "Product & Frontend",
                        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
                    },
                    {
                        "name": "Co-Builder",
                        "role": "Backend & Testing",
                        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
                    },
                ],
                tasks=[
                    {
                        "id": "t-1",
                        "title": "Keep the dashboard simple and easy for first-time users",
                        "assignedTo": "Treasure (Lead)",
                        "assignedAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
                        "role": "Frontend",
                        "status": "completed",
                        "dueDate": "This week",
                    },
                    {
                        "id": "t-2",
                        "title": "Test creating a real project and squad task in SQLite",
                        "assignedTo": "Co-Builder",
                        "assignedAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
                        "role": "Backend",
                        "status": "in-progress",
                        "dueDate": "This week",
                    },
                    {
                        "id": "t-3",
                        "title": "Walk through the live demo with our lecturer",
                        "assignedTo": "Treasure (Lead)",
                        "assignedAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
                        "role": "Demo",
                        "status": "todo",
                        "dueDate": "Next week",
                    },
                    {
                        "_kind": "milestone",
                        "id": "ms-1",
                        "title": "Simple UI & Login Working",
                        "targetDate": "Done",
                        "completed": True,
                    },
                    {
                        "_kind": "milestone",
                        "id": "ms-2",
                        "title": "Real Team Dogfooding Active",
                        "targetDate": "This week",
                        "completed": False,
                    },
                    {
                        "_kind": "milestone",
                        "id": "ms-3",
                        "title": "Ready for Lecturer Review",
                        "targetDate": "Next week",
                        "completed": False,
                    },
                ],
                created_at=now,
            )
        ]
        s.add_all(squads_seed)

    # 4. Seed Prep Sessions (Beginner-friendly practice sessions)
    if s.query(PrepSessionRow).count() == 0:
        prep_seed = [
            PrepSessionRow(
                id="session-1",
                date_month="DEC",
                date_day="05",
                title="Explain Your Project in 3 Minutes (Beginner Practice)",
                time_range="2:00 PM - 2:30 PM",
                type="behavioral",
                link_available=True,
                created_at=now,
            ),
            PrepSessionRow(
                id="session-2",
                date_month="DEC",
                date_day="10",
                title="Basic Coding & Problem-Solving Warmup",
                time_range="10:00 AM - 10:45 AM",
                type="technical",
                link_available=True,
                created_at=now,
            ),
        ]
        s.add_all(prep_seed)

    # 5. Seed Library Resources (Practical beginner learning checklist)
    if s.query(LibraryResourceRow).count() == 0:
        resources_seed = [
            LibraryResourceRow(
                id="res-1",
                section="technical",
                category="Version Control",
                title="Git & GitHub Basics: Pull, Commit, and Push Safely",
                duration="10 mins",
                completed=True,
                image="https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&auto=format&fit=crop&q=80",
                created_at=now,
            ),
            LibraryResourceRow(
                id="res-2",
                section="technical",
                category="Web Fundamentals",
                title="How React Components Talk to a FastAPI + SQLite Backend",
                duration="15 mins",
                completed=False,
                image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80",
                created_at=now,
            ),
            LibraryResourceRow(
                id="res-3",
                section="behavioral",
                category="Communication",
                title="How to Talk About Your Team Project Clearly (Even as a Beginner)",
                duration="10 mins",
                completed=False,
                image="https://images.unsplash.com/photo-1515169067868-5387ec356754?w=600&auto=format&fit=crop&q=80",
                created_at=now,
            ),
        ]
        s.add_all(resources_seed)

    s.commit()
