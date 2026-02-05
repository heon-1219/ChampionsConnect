import { Field, TextAreaField } from "../../components/Fields"
import type { UserProfile } from "../../data/types"

export function Profile({
  profile,
  onChange,
}: {
  profile: UserProfile
  onChange: (next: UserProfile) => void
}) {
  return (
    <div className="hc-screen">
      <div className="hc-sectionHeader">
        <div>
          <div className="hc-h1">My Profile</div>
          <div className="hc-subtle">Set a nickname and a short bio</div>
        </div>
      </div>

      <div className="hc-card hc-card--accent-purple" style={{ marginBottom: 12 }}>
        <div className="hc-row" style={{ alignItems: "center" }}>
          <div className="hc-avatar" aria-hidden="true">
            {profile.nickname.trim().slice(0, 1).toUpperCase() || "?"}
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="hc-card__title" style={{ marginTop: 0 }}>
              {profile.nickname || "(no nickname yet)"}
            </div>
            <div className="hc-subtle" style={{ marginTop: 2 }}>
              Age {profile.age || "—"}
            </div>
          </div>
        </div>
        {profile.bio && <div className="hc-card__body" style={{ marginTop: 10 }}>{profile.bio}</div>}
      </div>

      <div className="hc-card hc-card--plain">
        <div className="hc-form">
          <Field
            label="Nickname"
            value={profile.nickname}
            onChange={(v) => onChange({ ...profile, nickname: v })}
            placeholder="e.g., Hawk"
          />
          <Field
            label="Age"
            value={String(profile.age || "")}
            onChange={(v) => onChange({ ...profile, age: Math.max(0, Math.min(99, Number(v || 0))) })}
            type="number"
            min={0}
            max={99}
          />
          <TextAreaField
            label="Bio"
            value={profile.bio}
            onChange={(v) => onChange({ ...profile, bio: v })}
            placeholder="A quick intro (interests, weekend plans, etc.)"
            rows={4}
          />
          <div className="hc-subtle">Changes save automatically on this sample.</div>
        </div>
      </div>
    </div>
  )
}
