package models

import "gorm.io/gorm"

type Collaborator struct {
	gorm.Model
	ProjectID uint `gorm:"not null;index" json:"project_id"`
	UserID    uint `gorm:"not null;index" json:"user_id"`
	// no constraint: gorm would put the foreign key on user_profiles, which Postgres rejects
	User   UserProfile `gorm:"foreignKey:UserID;references:UserID;constraint:-" json:"user"`
	Role   string      `gorm:"not null" json:"role"`
	Status string      `json:"status"`
}
