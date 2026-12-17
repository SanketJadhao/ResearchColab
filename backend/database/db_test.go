package database

import (
	"strings"
	"testing"
)

// SQLite accepts a foreign key to a table that doesn't exist yet, but Postgres refuses it.
func TestProfilesDoNotReferenceCollaborators(t *testing.T) {
	t.Setenv("DATABASE_URL", "")
	t.Setenv("DB_PATH", "file::memory:?cache=shared")
	InitDatabase()

	var sql string
	if err := DB.Raw("SELECT sql FROM sqlite_master WHERE name = 'user_profiles'").Scan(&sql).Error; err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(sql, "users") {
		t.Fatalf("expected user_profiles to reference users: %s", sql)
	}
	if strings.Contains(sql, "collaborators") {
		t.Errorf("user_profiles must not reference collaborators: %s", sql)
	}
}
